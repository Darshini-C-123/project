"use client";
import { Input } from "@/components/ui/input";
import React, { useState } from "react";
import GooglePlacesAutocomplete from "react-google-places-autocomplete";

type GooglePlacesValue = {
  label: string;
  value: {
    description: string;
    place_id: string;
    reference: string;
    structured_formatting: {
      main_text: string;
      secondary_text: string;
    };
    terms: Array<{ offset: number; value: string }>;
    types: string[];
  };
};

const TripForm = ({
  onInput,
}: {
  onInput: (name: string, value: GooglePlacesValue | string) => void;
}) => {
  const [value, setValue] = useState<GooglePlacesValue | null>(null);

  console.log(value);
  return (
    <div className="mt-20 flex flex-col gap-10">
      <div>
        <h2 className="text-xl my-3 font-medium">
          What is your destination of choice?
        </h2>
        <GooglePlacesAutocomplete
          apiKey="AIzaSyBhclBnFgN3KmWak1YE1tiZBC-6LStk4Pk"
          selectProps={{
            value,
            onChange: (v: GooglePlacesValue) => {
              setValue(v);
              onInput("location", v);
            },
          }}
        />
      </div>
      <div>
        <h2 className="text-xl my-3 font-medium">How many days?</h2>
        <Input
          placeholder="Ex: 2"
          type="number"
          onChange={(e) => {
            onInput("numberOfDays", e.target.value);
          }}
        />
      </div>
    </div>
  );
};

export default TripForm;
