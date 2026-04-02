package main

import (
	"fmt"
	"log"
	"net/http"

	"github.com/unadkatdinky/cinecraft-api/internal/database"
	"github.com/unadkatdinky/cinecraft-api/internal/handlers"

	"github.com/go-chi/chi/v5"
	"github.com/go-chi/chi/v5/middleware"
	"github.com/go-chi/cors"
	
	// FIX: We give your internal package an alias so it doesn't clash with Chi's middleware
	myMiddleware "github.com/unadkatdinky/cinecraft-api/internal/middleware"
)

func main() {
	database.Connect()

	r := chi.NewRouter()
	
	// These use the standard Chi middleware
	r.Use(middleware.Logger)
	r.Use(middleware.Recoverer)

	// --- CORS Middleware ---
	r.Use(cors.Handler(cors.Options{
		AllowedOrigins: []string{
			"http://localhost:3000",
			"http://127.0.0.1:3000",
			"http://10.30.2.7:3000",
		},
		AllowedMethods:   []string{"GET", "POST", "PUT", "DELETE", "OPTIONS"},
		AllowedHeaders:   []string{"Accept", "Authorization", "Content-Type", "X-CSRF-Token"},
		AllowCredentials: true,
		MaxAge:           300,
	}))

	// --- API Routes ---
	r.Get("/health", func(w http.ResponseWriter, r *http.Request) {
		w.Header().Set("Content-Type", "application/json")
		w.WriteHeader(http.StatusOK)
		w.Write([]byte(`{"status": "API is online"}`))
	})

	r.Post("/api/auth/register", handlers.RegisterUser)
	r.Post("/api/auth/login", handlers.LoginUser)

	// --- Protected VIP Routes ---
	r.Group(func(r chi.Router) {
		// FIX: Use the alias here for your custom Bouncer!
		r.Use(myMiddleware.RequireAuth) 
		
		// This route is now protected!
		r.Get("/api/user/watchlist", handlers.GetUserWatchlist) 
		r.Post("/api/user/watchlist/add", handlers.AddToWatchlist)
	})

	port := "8080"
	fmt.Printf("🎬 CineCraft Backend online at http://0.0.0.0:%s\n", port)

	err := http.ListenAndServe("0.0.0.0:"+port, r)
	if err != nil {
		log.Fatal("Server failed to start: ", err)
	}
}