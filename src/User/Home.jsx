import React, { useEffect, useState } from 'react'
import httpClient from "../API/Axios";
export default function Home() {
  const [locationData, setLocationData] = useState([]);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    dob: "",
    gender: "",
    country: "",
    state: "",
    city: ""
  });
  const [errors, setErrors] = useState({});
  // GET API
  const getLocationData = async () => {
    try {
      const response = await httpClient.get(
        "https://69fdcdda30ad0a6fd1c18059.mockapi.io/postapi"
      );
      console.log(response.data);
      setLocationData(response.data);
    } catch (error) {
      console.log(error);
    }
  };
  useEffect(() => {
    getLocationData();  }, []);

  // Handle Change

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });

    setErrors({
      ...errors,
      [e.target.name]: ""
    });
  };

  // Validation

  const validate = () => {

    let newErrors = {};
    if (!formData.firstName) {
      newErrors.firstName = "First Name is required";
    }
    if (!formData.lastName) {
      newErrors.lastName = "Last Name is required";
    }
    if (!formData.email) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Invalid Email";
    }
    if (!formData.phone) {
      newErrors.phone = "Phone number is required";
    } else if (formData.phone.length !== 10) {
      newErrors.phone = "Phone must be 10 digits";
    }
    if (!formData.dob) {
      newErrors.dob = "Date of Birth is required";
    }
    if (!formData.gender) {
      newErrors.gender = "Please select gender";
    }
    if (!formData.country) {
      newErrors.country = "Please select country";
    }
    if (!formData.state) {
      newErrors.state = "Please select state";
    }
    if (!formData.city) {
      newErrors.city = "Please select city";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  // POST API

  const handleSubmit = async (e) => {

    e.preventDefault();

    if (!validate()) {
      return;
    }

    try {
      const response = await httpClient.post( "https://69fdcdda30ad0a6fd1c18059.mockapi.io/postapi",  formData );
      console.log(response.data);
      alert("Registration Successful");

      // Reset Form

      setFormData({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        dob: "",
        gender: "",
        country: "",
        state: "",
        city: ""
      });

    } catch (error) {

      console.log(error);

      alert("Something went wrong");
    }
  };

  return (

    <div className="flex items-center justify-center bg-gray-100 p-4 min-h-screen">

      <div className="border-2 border-gray-700 bg-white p-5 shadow-lg w-[420px]">

        <h1 className="text-3xl font-bold text-center mb-6 font-serif">
          Registration Form
        </h1>

        <form className="space-y-3" onSubmit={handleSubmit}>

          {/* First Name */}

          <div>
            <div className="grid grid-cols-3 items-center gap-2">

              <label className="text-lg font-serif">
                First Name:
              </label>

              <input
                type="text"
                name="firstName"
                value={formData.firstName}
                onChange={handleChange}
                className="col-span-2 border border-gray-400 px-2 py-1 text-sm outline-none"
              />

            </div>

            <p className="text-red-500 text-sm ml-[140px]">
              {errors.firstName}
            </p>
          </div>

          {/* Last Name */}

          <div>
            <div className="grid grid-cols-3 items-center gap-2">

              <label className="text-lg font-serif">
                Last Name:
              </label>

              <input
                type="text"
                name="lastName"
                value={formData.lastName}
                onChange={handleChange}
                className="col-span-2 border border-gray-400 px-2 py-1 text-sm outline-none"
              />

            </div>

            <p className="text-red-500 text-sm ml-[140px]">
              {errors.lastName}
            </p>
          </div>

          {/* Email */}

          <div>
            <div className="grid grid-cols-3 items-center gap-2">

              <label className="text-lg font-serif">
                Email:
              </label>

              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="col-span-2 border border-gray-400 px-2 py-1 text-sm outline-none"
              />

            </div>

            <p className="text-red-500 text-sm ml-[140px]">
              {errors.email}
            </p>
          </div>

          {/* Phone */}

          <div>
            <div className="grid grid-cols-3 items-center gap-2">

              <label className="text-lg font-serif">
                Phno:
              </label>

              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                className="col-span-2 border border-gray-400 px-2 py-1 text-sm outline-none"
              />

            </div>

            <p className="text-red-500 text-sm ml-[140px]">
              {errors.phone}
            </p>
          </div>

          {/* DOB */}

          <div>
            <div className="grid grid-cols-3 items-center gap-2">

              <label className="text-lg font-serif">
                Dob:
              </label>

              <input
                type="date"
                name="dob"
                value={formData.dob}
                onChange={handleChange}
                className="col-span-2 border border-gray-400 px-2 py-1 text-sm outline-none"
              />

            </div>

            <p className="text-red-500 text-sm ml-[140px]">
              {errors.dob}
            </p>
          </div>

          {/* Gender */}

          <div>

            <div className="grid grid-cols-3 items-center gap-2">

              <label className="text-lg font-serif">
                Gender:
              </label>

              <div className="col-span-2 flex gap-4 text-sm">

                <label>
                  <input
                    type="radio"
                    name="gender"
                    value="Male"
                    checked={formData.gender === "Male"}
                    onChange={handleChange}
                  /> Male
                </label>

                <label>
                  <input
                    type="radio"
                    name="gender"
                    value="Female"
                    checked={formData.gender === "Female"}
                    onChange={handleChange}
                  /> Female
                </label>

              </div>

            </div>

            <p className="text-red-500 text-sm ml-[140px]">
              {errors.gender}
            </p>

          </div>

          {/* Country */}

          <div>

            <div className="grid grid-cols-3 items-center gap-2">

              <label className="text-lg font-serif">
                Country:
              </label>

              <select
                name="country"
                value={formData.country}
                onChange={handleChange}
                className="col-span-2 border border-gray-400 px-2 py-1 text-sm outline-none"
              >

                <option value="">
                  Select Country
                </option>

                {
                  locationData.map((item) => (

                    <option
                      key={item.id}
                      value={item.country}
                    >
                      {item.country}
                    </option>

                  ))
                }

              </select>

            </div>

            <p className="text-red-500 text-sm ml-[140px]">
              {errors.country}
            </p>

          </div>

          {/* State */}

          <div>

            <div className="grid grid-cols-3 items-center gap-2">

              <label className="text-lg font-serif">
                State:
              </label>

              <select
                name="state"
                value={formData.state}
                onChange={handleChange}
                className="col-span-2 border border-gray-400 px-2 py-1 text-sm outline-none"
              >

                <option value="">
                  Select State
                </option>

                {
                  locationData.map((item) => (

                    <option
                      key={item.id}
                      value={item.state}
                    >
                      {item.state}
                    </option>

                  ))
                }

              </select>

            </div>

            <p className="text-red-500 text-sm ml-[140px]">
              {errors.state}
            </p>

          </div>

          {/* City */}

          <div>

            <div className="grid grid-cols-3 items-center gap-2">

              <label className="text-lg font-serif">
                City:
              </label>

              <select
                name="city"
                value={formData.city}
                onChange={handleChange}
                className="col-span-2 border border-gray-400 px-2 py-1 text-sm outline-none"
              >

                <option value="">
                  Select City
                </option>

                {
                  locationData.map((item) => (

                    <option
                      key={item.id}
                      value={item.city}
                    >
                      {item.city}
                    </option>

                  ))
                }

              </select>

            </div>

            <p className="text-red-500 text-sm ml-[140px]">
              {errors.city}
            </p>

          </div>

          {/* Buttons */}

          <div className="flex justify-center gap-4 pt-2">

            <button
              type="reset"
              className="border border-gray-500 px-4 py-1 text-sm hover:bg-gray-200"
            >
              Reset
            </button>

            <button
              type="submit"
              className="border border-gray-500 px-4 py-1 text-sm hover:bg-gray-200"
            >
              Register
            </button>

          </div>

        </form>

      </div>

    </div>
  )
}