import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { tripsApi, type NewTrip } from "../api/trips";
import { TripForm } from "../components/TripForm";
import { trackEvent, tripLengthDays } from "../analytics/pendo";

/** Plans a new trip, then goes back to the trip list. */
export function NewTripPage() {
  const navigate = useNavigate();
  const [error, setError] = useState<string | null>(null);

  const createTrip = async (trip: NewTrip) => {
    try {
      setError(null);
      const created = await tripsApi.create(trip);
      // Track event: the API created a new trip.
      trackEvent("Trip created", {
        trip_id: created.id,
        destination: trip.destination,
        travelers: trip.travelers,
        trip_length_days: tripLengthDays(trip.startDate, trip.endDate),
      });
      navigate("/trips");
    } catch (e) {
      setError((e as Error).message);
    }
  };

  return (
    <>
      <TripForm heading="Plan a trip" submitLabel="Add trip" onSubmit={createTrip} />
      {error && <p className="error">{error}</p>}
    </>
  );
}
