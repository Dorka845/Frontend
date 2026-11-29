import {sortPlacesByDistance } from './loc.js';

export async function fetchPlaces(endpoint) {
  const response = await fetch(`http://localhost:3000/${endpoint}`);
  const responseData = await response.json();

  if (!response.ok) {
    throw new Error(response.status + " - Failed to fetch places");
  }
  
  const sortedPlaces = sortPlacesByDistance(
    responseData.places,
    47.5220988,
    19.0627281,
  );

  return sortedPlaces;
}
