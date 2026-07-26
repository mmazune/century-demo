import { Footer } from "@/components/layout/Footer";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { HomeExperience } from "@/components/sections/HomeExperience";
import { getFeaturedMovie, getResolvedMovies } from "@/lib/resolve-movies";

export default async function HomePage() {
  const [featuredMovie, movies] = await Promise.all([getFeaturedMovie(), getResolvedMovies()]);
  const allPostersFallback = movies.every((movie) => movie.imageStatus.poster === "fallback");

  if (process.env.NODE_ENV === "development" && allPostersFallback) {
    console.warn("[tmdb] Homepage is using fallback posters for every movie. TMDb env missing or TMDb artwork failed.");
  }

  return (
    <>
      <SiteHeader overlay />
      <HomeExperience featuredMovie={featuredMovie} movies={movies} />
      <Footer />
    </>
  );
}
