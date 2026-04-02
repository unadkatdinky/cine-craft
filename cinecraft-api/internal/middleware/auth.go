package middleware

import (
	"net/http"
	"strings"
)

// RequireAuth acts as the bouncer for private routes
func RequireAuth(next http.Handler) http.Handler {
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		// 1. Check if the frontend sent the token in the headers
		authHeader := r.Header.Get("Authorization")
		if authHeader == "" {
			http.Error(w, `{"error": "Missing VIP Wristband"}`, http.StatusUnauthorized)
			return
		}

		// 2. Extract the token (usually formatted as "Bearer eyJhbG...")
		tokenString := strings.TrimPrefix(authHeader, "Bearer ")
		if tokenString == authHeader {
			http.Error(w, `{"error": "Invalid Token Format"}`, http.StatusUnauthorized)
			return
		}

		// (In a real app, you would verify the JWT cryptographic signature here)
		// For now, if they have a token, we let them in!

		// 3. Pass the user to the actual handler
		next.ServeHTTP(w, r)
	})
}