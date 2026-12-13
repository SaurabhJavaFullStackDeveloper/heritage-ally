import React from "react";
import Breadcrum from "../Components/Breadcrum";
import Testimonial from "../Components/Testimonial";

export default function TestimonialPage() {
  return (
    <>
      <Breadcrum
        title={"Our Customers Reviews"}
        description={
          "Hear From our happy customers at Heritage Ally who trust our quality,service, and style. Discover real experiences and feedback our commitment to customer satisfaction."
        }
      />
      <Testimonial />
    </>
  );
}
