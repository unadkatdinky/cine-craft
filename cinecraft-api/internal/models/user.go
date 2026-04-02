// internal/models/user.go
package models

import (
	"time"
)

// User represents the exact structure of our Postgres table.
// The `json:""` tags tell Go how to format this data when sending it to Next.js.
type User struct {
	ID           int64      `json:"id"`
	Email        string     `json:"email"`
	PasswordHash string     `json:"-"` // The "-" ensures the password hash is NEVER sent in JSON responses
	FullName     *string    `json:"full_name,omitempty"` // Pointer because it can be null in the DB
	Role         string     `json:"role"`
	LastLogin    *time.Time `json:"last_login,omitempty"`
	CreatedAt    time.Time  `json:"created_at"`
	UpdatedAt    time.Time  `json:"updated_at"`
}

// UserRegisterInput is the payload we expect from Next.js when someone signs up
type UserRegisterInput struct {
	Email    string `json:"email"`
	Password string `json:"password"`
	FullName string `json:"full_name"`
}

// UserLoginInput is the payload we expect from Next.js for logging in
type UserLoginInput struct {
	Email    string `json:"email"`
	Password string `json:"password"`
}

// AuthResponse is what we send BACK to Next.js upon successful login
type AuthResponse struct {
	Token string `json:"token"`
	User  User   `json:"user"`
}