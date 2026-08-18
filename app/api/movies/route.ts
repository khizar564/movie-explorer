import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  try {
    const token = process.env.TMDB_API_TOKEN;

    if (!token) {
      return NextResponse.json(
        { error: "TMDB API token is missing" },
        { status: 500 },
      );
    }

    const search = request.nextUrl.searchParams.get("search");
    const category = request.nextUrl.searchParams.get("category");

    let url = "";

    // Search movies
    if (search) {
      url = `https://api.themoviedb.org/3/search/movie?query=${encodeURIComponent(
        search,
      )}&language=en-US&page=1`;
    }

    // Category movies
    else if (category) {
      const categoryMap: Record<string, number> = {
        action: 28,
        comedy: 35,
        drama: 18,
        horror: 27,
        "sci-fi": 878,
      };

      const genreId = categoryMap[category.toLowerCase()];

      if (!genreId) {
        return NextResponse.json(
          { error: "Invalid category" },
          { status: 400 },
        );
      }

      url = `https://api.themoviedb.org/3/discover/movie?with_genres=${genreId}&language=en-US&sort_by=popularity.desc&page=1`;
    }

    // Popular movies
    else {
      url =
        "https://api.themoviedb.org/3/movie/popular?language=en-US&page=1";
    }

    const response = await fetch(url, {
      headers: {
        Authorization: `Bearer ${token}`,
        accept: "application/json",
      },
    });

    if (!response.ok) {
      return NextResponse.json(
        { error: "Failed to fetch movies from TMDB" },
        { status: response.status },
      );
    }

    const data = await response.json();

    return NextResponse.json(data);
  } catch (error) {
    console.error("TMDB Error:", error);

    return NextResponse.json(
      { error: "Something went wrong" },
      { status: 500 },
    );
  }
}