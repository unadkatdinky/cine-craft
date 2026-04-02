package handlers

import (
	"database/sql"
	"encoding/json"
	"net/http"
	"os"
	"time"

	"github.com/golang-jwt/jwt/v5"
	"github.com/unadkatdinky/cinecraft-api/internal/database"
	"github.com/unadkatdinky/cinecraft-api/internal/models"
	"golang.org/x/crypto/bcrypt"
)

// RegisterUser handles the POST /api/auth/register route
func RegisterUser(w http.ResponseWriter, r *http.Request) {
	// 1. Parse the incoming JSON payload from Next.js
	var input models.UserRegisterInput
	if err := json.NewDecoder(r.Body).Decode(&input); err != nil {
		http.Error(w, `{"error": "Invalid request body"}`, http.StatusBadRequest)
		return
	}

	// Basic validation
	if input.Email == "" || input.Password == "" {
		http.Error(w, `{"error": "Email and password are required"}`, http.StatusBadRequest)
		return
	}

	// 2. Hash the password securely (Never store plaintext passwords!)
	hashedPassword, err := bcrypt.GenerateFromPassword([]byte(input.Password), bcrypt.DefaultCost)
	if err != nil {
		http.Error(w, `{"error": "Failed to secure password"}`, http.StatusInternalServerError)
		return
	}

	// 3. Insert the new user into PostgreSQL and return the generated data
	query := `
		INSERT INTO users (email, password_hash, full_name) 
		VALUES ($1, $2, $3) 
		RETURNING id, email, full_name, role, created_at, updated_at
	`

	var newUser models.User
	
	// QueryRowContext executes the SQL and maps the RETURNING values directly into our Go struct
	err = database.DB.QueryRowContext(r.Context(), query, 
		input.Email, 
		string(hashedPassword), 
		input.FullName,
	).Scan(
		&newUser.ID, 
		&newUser.Email, 
		&newUser.FullName, 
		&newUser.Role, 
		&newUser.CreatedAt,
		&newUser.UpdatedAt,
	)

	if err != nil {
		// If the email already exists, Postgres throws an error which we catch here
		http.Error(w, `{"error": "Email already in use"}`, http.StatusConflict)
		return
	}

	// 4. Send the success response back to Next.js
	// Notice how the password is NOT in this struct, so it is safe to send
	w.Header().Set("Content-Type", "application/json")
	w.WriteHeader(http.StatusCreated)
	json.NewEncoder(w).Encode(newUser)
}

func LoginUser(w http.ResponseWriter, r *http.Request) {
	// 1. Parse the incoming JSON
	var input models.UserLoginInput
	if err := json.NewDecoder(r.Body).Decode(&input); err != nil {
		http.Error(w, `{"error": "Invalid request body"}`, http.StatusBadRequest)
		return
	}

	// 2. Find the user in the database by their email
	var user models.User
	var dbPasswordHash string

	query := `SELECT id, email, password_hash, full_name, role FROM users WHERE email = $1`
	err := database.DB.QueryRowContext(r.Context(), query, input.Email).Scan(
		&user.ID,
		&user.Email,
		&dbPasswordHash,
		&user.FullName,
		&user.Role,
	)

	if err != nil {
		if err == sql.ErrNoRows {
			http.Error(w, `{"error": "Invalid email or password"}`, http.StatusUnauthorized)
			return
		}
		http.Error(w, `{"error": "Database error"}`, http.StatusInternalServerError)
		return
	}

	// 3. Compare the typed password with the hashed password in the DB
	err = bcrypt.CompareHashAndPassword([]byte(dbPasswordHash), []byte(input.Password))
	if err != nil {
		http.Error(w, `{"error": "Invalid email or password"}`, http.StatusUnauthorized)
		return
	}

	// 4. Update the "last_login" timestamp (because we are good engineers)
	updateQuery := `UPDATE users SET last_login = NOW() WHERE id = $1`
	database.DB.ExecContext(r.Context(), updateQuery, user.ID)

	// 5. Generate the JWT Wristband
	secretKey := os.Getenv("JWT_SECRET")
	if secretKey == "" {
		http.Error(w, `{"error": "Server misconfiguration"}`, http.StatusInternalServerError)
		return
	}

	// Create the claims (the data stored inside the token)
	claims := jwt.MapClaims{
		"user_id": user.ID,
		"role":    user.Role,
		"exp":     time.Now().Add(time.Hour * 72).Unix(), // Token expires in 72 hours
	}

	token := jwt.NewWithClaims(jwt.SigningMethodHS256, claims)
	tokenString, err := token.SignedString([]byte(secretKey))
	if err != nil {
		http.Error(w, `{"error": "Could not generate token"}`, http.StatusInternalServerError)
		return
	}

	// 6. Send the Token and User Data back to Next.js
	response := models.AuthResponse{
		Token: tokenString,
		User:  user,
	}

	w.Header().Set("Content-Type", "application/json")
	json.NewEncoder(w).Encode(response)
}