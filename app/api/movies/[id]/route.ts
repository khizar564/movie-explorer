import { NextResponse } from "next/server";

type Params = {
  params: Promise<{
    id: string;
  }>;
};

export async function GET(
  request: Request,
  { params }: Params,
) {
  try {
    const { id } = await params;

    const token = process.env.TMDB_API_TOKEN;

    if (!token) {
      return NextResponse.json(
        { error: "TMDB API token is missing." },
        { status: 500 },
      );
    }

    const response = await fetch(
      `https://api.themoviedb.org/3/movie/${id}?language=en-US`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
          accept: "application/json",
        },
      },
    );

    if (!response.ok) {
      return NextResponse.json(
        { error: "Movie not found." },
        { status: response.status },
      );
    }

    const movie = await response.json();

    return NextResponse.json(movie);
  } catch (error) {
    console.error("Movie details error:", error);

    return NextResponse.json(
      { error: "Failed to load movie details." },
      { status: 500 },
    );
  }
}