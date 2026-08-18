import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  try {
    const token = process.env.TMDB_API_TOKEN;

    if (!token) {
      console.error("TMDB_API_TOKEN is missing");

      return NextResponse.json(
        { error: "TMDB API token is missing" },
        { status: 500 }
      );
    }

    const search = request.nextUrl.searchParams.get("search");
    const category = request.nextUrl.searchParams.get("category");

    let url = "";

    // Search movies
    if (search) {
      url = `https://api.themoviedb.org/3/search/movie?query=${encodeURIComponent(
        search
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
          { status: 400 }
        );
      }

      url = `https://api.themoviedb.org/3/discover/movie?with_genres=${genreId}&language=en-US&sort_by=popularity.desc&page=1`;
    }

    // Popular movies
    else {
      url =
        "https://api.themoviedb.org/3/movie/popular?language=en-US&page=1";
    }

    console.log("TMDB Request:", url);

    const response = await fetch(url, {
      headers: {
        Authorization: `Bearer ${token}`,
        accept: "application/json",
      },
    });

    const responseText = await response.text();

    console.log("TMDB Status:", response.status);
    console.log("TMDB Response:", responseText);

    if (!response.ok) {
      return NextResponse.json(
        {
          error: "TMDB request failed",
          status: response.status,
          details: responseText,
        },
        { status: response.status }
      );
    }

    const data = JSON.parse(responseText);

    return NextResponse.json(data);
  } catch (error) {
    console.error("TMDB Error:", error);

    return NextResponse.json(
      {
        error: "Something went wrong",
        details:
          error instanceof Error ? error.message : String(error),
      },
      { status: 500 }
    );
  }
}