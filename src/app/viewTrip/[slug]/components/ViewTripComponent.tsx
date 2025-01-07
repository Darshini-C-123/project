"use client";
import { db } from "@/app/lib/firebaseConfig";
import { doc, getDoc } from "firebase/firestore";
import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";
import InfoSection from "./InfoSection";
import HotelSection from "./HotelSection";
import PlacesToVisit from "./PlacesToVisit";
import Footer from "./Footer";

interface GeoCoordinates {
  latitude: number;
  longitude: number;
}

export interface HotelOption {
  description: string;
  geo_coordinates: GeoCoordinates;
  hotel_address: string;
  hotel_image_url: string;
  hotel_name: string;
  price: string;
  rating: number;
}

export interface Activity {
  geo_coordinates: {
    latitude: number;
    longitude: number;
  };
  place_details: string;
  place_image_url: string;
  place_name: string;
  rating: number;
  ticket_pricing: string;
  time_travel: string;
  time?: string;
}

interface ItineraryDay {
  best_time_to_visit: string;
  theme: string;
  activities: Activity[];
}

interface Itinerary {
  day1?: ItineraryDay;
  day2?: ItineraryDay;
  day3?: ItineraryDay;
  [key: string]: ItineraryDay | undefined;
}

interface TripDetails {
  budget: string;
  duration: string;
  days: string;
  location: string;
  travelers: string;
}

interface UserSelection {
  location: {
    label: string;
  };
  budget: string;
  traveler: string;
  numberOfDays: string;
}

interface TripData {
  hotel_options: HotelOption[];
  itinerary: Itinerary;
  trip_details: TripDetails;
}

export interface ViewTripProps {
  id: string;
  email: string;
  tripData: TripData;
  userSelection: UserSelection;
}

const ViewTripComponent = ({ id }: { id: string }) => {
  const [trip, setTrip] = useState<ViewTripProps | null>(null);

  useEffect(() => {
    if (id) {
      GetTripData();
    }
  }, [id]);

  //   Get data from fire base
  const GetTripData = async () => {
    const docRef = doc(db, "AITrips", id);
    const docSnap = await getDoc(docRef);

    if (docSnap) {
      setTrip(docSnap.data() as ViewTripProps);
    } else {
      console.log("No document data");
      toast.error("No trip found!");
    }
  };

  return (
    <div className="p-10 md:px-20 lg:px-44 xl:px-56">
      {/* Information Section */}
      <InfoSection trip={trip} />
      {/* Recommended hotels */}
      <HotelSection trip={trip} />
      {/* Daily plan */}

      <PlacesToVisit trip={trip} />
      {/* Footer */}
      <Footer />
    </div>
  );
};

export default ViewTripComponent;
