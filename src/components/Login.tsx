"use client";

import React, { useState } from "react";
import { useUser } from "@/context/UserContext";

export default function SignUpForm() {
  const { login } = useUser();

  const [formData, setFormData] = useState({
    name: "",
    class: "10",
    interests: "",
  });

  const [errors, setErrors] = useState({
    name: "",
    class: "",
    interests: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  // Handle form input changes
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: "" })); // Clear field error
  };

  // Manual validation
  const validate = () => {
    const newErrors = { name: "", class: "", interests: "" };
    let isValid = true;

    if (formData.name.trim().length < 2) {
      newErrors.name = "Name must be at least 2 characters.";
      isValid = false;
    }

    if (
      formData.class !== "10" &&
      formData.class.toLowerCase() !== "class 10"
    ) {
      newErrors.class = "This service is for Class 10 students only.";
      isValid = false;
    }

    if (formData.interests.trim().length < 5) {
      newErrors.interests = "Please tell us about your interests.";
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  // Handle submit
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    try {
      login(formData);
      console.log("Form submitted:", formData);
    } catch (err) {
      console.error("Signup error:", err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="rounded-lg border bg-card text-card-foreground shadow-sm">
      <form onSubmit={handleSubmit}>
        <div className="space-y-4 p-6 pt-6">
          {/* Full Name */}
          <div className="space-y-2">
            <label className="text-sm font-medium leading-none">
              Full Name
            </label>
            <input
              type="text"
              name="name"
              placeholder="e.g., Ada Lovelace"
              value={formData.name}
              onChange={handleChange}
              className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-base ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 md:text-sm"
            />
            {errors.name && (
              <p className="text-sm text-destructive">{errors.name}</p>
            )}
          </div>

          {/* Class */}
          <div className="space-y-2">
            <label className="text-sm font-medium leading-none">Class</label>
            <input
              type="text"
              name="class"
              placeholder="10"
              value={formData.class}
              onChange={handleChange}
              className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-base ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 md:text-sm"
            />
            {errors.class && (
              <p className="text-sm text-destructive">{errors.class}</p>
            )}
          </div>

          {/* Interests */}
          <div className="space-y-2">
            <label className="text-sm font-medium leading-none">
              Your Interests
            </label>
            <textarea
              name="interests"
              placeholder="e.g., Computers, Science, Art, Sports..."
              value={formData.interests}
              onChange={handleChange}
              className="flex min-h-[100px] w-full rounded-md border border-input bg-background px-3 py-2 text-base ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 md:text-sm"
            />
            {errors.interests && (
              <p className="text-sm text-destructive">{errors.interests}</p>
            )}
          </div>
        </div>

        {/* Submit */}
        <div className="flex items-center p-6 pt-0">
          <button
            type="submit"
            disabled={isSubmitting}
            className="inline-flex items-center bg-black text-white justify-center whitespace-nowrap rounded-md text-sm font-medium bg-primary text-primary-foreground hover:bg-primary/90 h-10 px-4 py-2 w-full transition-colors disabled:opacity-50"
          >
            {isSubmitting ? "Signing up..." : "Start Exploring"}
          </button>
        </div>
      </form>
    </div>
  );
}
