package handlers

import (
	
	"encoding/json"
	"net/http"
	"log"
	
	// Import your database package so we can use the connection pool
	"github.com/unadkatdinky/cinecraft-api/internal/database" 
)

// WatchlistItem defines the blueprint matching our SQL table
type WatchlistItem struct {
	ID     int    `json:"id"`
	Title  string `json:"title"`
	Status string `json:"status"`
}

func GetUserWatchlist(w http.ResponseWriter, r *http.Request) {
	// 1. In a fully polished app, you would extract the user_id from the JWT here.
	// For now, we will hardcode user_id 1 just to test the database connection.
	userID := 1 

	// 2. The Actual SQL Query
	// We use Query() because we expect multiple rows back.
	rows, err := database.DB.Query("SELECT id, title, status FROM watchlist WHERE user_id = $1", userID)
	if err != nil {
		log.Println("Database error:", err)
		http.Error(w, `{"error": "Failed to fetch watchlist"}`, http.StatusInternalServerError)
		return
	}
	defer rows.Close() // ALWAYS defer closing rows to prevent memory leaks!

	// 3. The "Catching" Array
	var movies []WatchlistItem

	// 4. Loop through the SQL rows and scan them into our Go struct
	for rows.Next() {
		var m WatchlistItem
		// The order here MUST match the exact order of your SELECT statement
		if err := rows.Scan(&m.ID, &m.Title, &m.Status); err != nil {
			log.Println("Row scan error:", err)
			continue
		}
		movies = append(movies, m)
	}

	// 5. Send the real database data back to Next.js
	w.Header().Set("Content-Type", "application/json")
	w.WriteHeader(http.StatusOK)
	json.NewEncoder(w).Encode(movies)
}