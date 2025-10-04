import React, { useEffect, useState } from "react";

const FloatingLabelInput = ({
  label,
  name,
  value,
  onChange,
  type = "text",
  required = false,
  placeholder = "",
  accept,
}) => {
  return (
    <div className="relative z-0 w-full group">
      <input
        type={type}
        name={name}
        id={name}
        value={value}
        onChange={onChange}
        required={required}
        placeholder=" "
        accept={accept}
        className="block py-2.5 px-0 w-full text-sm text-gray-900 bg-transparent border-0 border-b-2 border-gray-300 appearance-none focus:outline-none focus:ring-0 focus:border-indigo-600 peer"
      />
      <label
        htmlFor={name}
        className="absolute text-sm text-gray-500 duration-300 transform -translate-y-6 scale-75 top-3 left-0 origin-[0] 
                   peer-placeholder-shown:translate-y-0 peer-placeholder-shown:scale-100 
                   peer-focus:-translate-y-6 peer-focus:scale-75 peer-focus:text-indigo-600 cursor-text"
      >
        {label}
      </label>
    </div>
  );
};

const FloatingLabelTextarea = ({
  label,
  name,
  value,
  onChange,
  required = false,
  rows = 1,
}) => {
  return (
    <div className="relative z-0 w-full group">
      <textarea
        id={name}
        name={name}
        value={value}
        onChange={onChange}
        required={required}
        rows={rows}
        placeholder=" "
        className="block py-2.5 px-0 w-full text-sm text-gray-900 bg-transparent border-0 border-b-2 border-gray-300 appearance-none resize-none focus:outline-none focus:ring-0 focus:border-indigo-600 peer"
      />
      <label
        htmlFor={name}
        className="absolute text-sm text-gray-500 duration-300 transform -translate-y-6 scale-75 top-3 left-0 origin-[0] 
                   peer-placeholder-shown:translate-y-0 peer-placeholder-shown:scale-100 
                   peer-focus:-translate-y-6 peer-focus:scale-75 peer-focus:text-indigo-600 cursor-text"
      >
        {label}
      </label>
    </div>
  );
};

const FloatingLabelSelect = ({
  label,
  name,
  value,
  onChange,
  required,
  options,
}) => {
  return (
    <div className="relative z-0 w-full group">
      <select
        id={name}
        name={name}
        value={value}
        onChange={onChange}
        required={required}
        className="block appearance-none w-full bg-transparent border-0 border-b-2 border-gray-300 text-gray-900 py-2.5 px-0 text-sm focus:outline-none focus:ring-0 focus:border-indigo-600 peer"
      >
        <option value="" disabled hidden></option>
        {options.map((opt) => (
          <option
            key={opt}
            value={
              opt === "Select" ||
              opt === "Select Area" ||
              opt === "Select Qualification"
                ? ""
                : opt
            }
          >
            {opt}
          </option>
        ))}
      </select>
      <label
        htmlFor={name}
        className="absolute text-sm text-gray-500 duration-300 transform -translate-y-6 scale-75 top-3 left-0 origin-[0] 
                   peer-placeholder-shown:translate-y-0 peer-placeholder-shown:scale-100 
                   peer-focus:-translate-y-6 peer-focus:scale-75 peer-focus:text-indigo-600 cursor-pointer"
      >
        {label}
      </label>
      <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3">
        <svg
          className="w-5 h-5 text-gray-400"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 9l-7 7-7-7"
          />
        </svg>
      </div>
    </div>
  );
};

const FileInput = ({ label, name, value, onChange, accept }) => {
  const [fileName, setFileName] = useState(value ? value.name : "");

  const handleFileChange = (e) => {
    onChange(e);
    if (e.target.files.length > 0) {
      setFileName(e.target.files[0].name);
    } else {
      setFileName("");
    }
  };

  const clearFile = () => {
    onChange({
      target: {
        name,
        type: "file",
        files: [],
      },
    });
    setFileName("");
  };

  useEffect(() => {
    setFileName(value ? value.name : "");
  }, [value]);

  return (
    <div className="md:col-span-2">
      <label
        htmlFor={name}
        className="block text-sm font-medium text-gray-700 mb-2"
      >
        {label}
      </label>
      <div className="flex items-center space-x-4">
        <label
          htmlFor={name}
          className="cursor-pointer rounded-md bg-indigo-600 px-4 py-2 text-white text-sm font-semibold hover:bg-indigo-700 transition"
        >
          Choose File
        </label>
        <input
          id={name}
          name={name}
          type="file"
          onChange={handleFileChange}
          required
          accept={accept}
          className="sr-only"
        />
        <span className="text-gray-600 text-sm truncate max-w-xs">
          {fileName || "No file selected"}
        </span>
        {fileName && (
          <button
            type="button"
            onClick={clearFile}
            className="text-red-500 hover:text-red-700 text-sm"
            aria-label="Clear file selection"
          >
            Clear
          </button>
        )}
      </div>
    </div>
  );
};

const ToggleSwitch = ({ label, checked, onChange, id }) => {
  return (
    <div className="flex items-center space-x-3">
      <label
        htmlFor={id}
        className="relative inline-flex items-center cursor-pointer"
      >
        <input
          type="checkbox"
          id={id}
          className="sr-only peer"
          checked={checked}
          onChange={onChange}
        />
        <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-indigo-500 rounded-full peer peer-checked:bg-indigo-600 transition-all"></div>
        <div className="absolute left-1 top-1 bg-white w-4 h-4 rounded-full transition-transform peer-checked:translate-x-5"></div>
      </label>
      <span
        className="text-gray-800 font-semibold select-none cursor-pointer"
        onClick={() => onChange({ target: { checked: !checked, id } })}
      >
        {label}
      </span>
    </div>
  );
};

const App = () => {
  const [formData, setFormData] = useState({
    fullName: "",
    fatherName: "",
    address: "",
    email: "",
    phone: "",
    maritalStatus: "",
    gender: "",
    area: "",
    dateOfBirth: "",
    cnic: "",
    qualification: "",
    position: "",
    resume: null,
    linkedIn: "",
    portfolio: "",
    github: "",
    skills: "",
    working: false,
    jobTitle: "",
    salary: "",
    noticePeriod: "",
    availability: "",
  });

  const areaOptions = [
    "Select Area",
    "Karachi",
    "Lahore",
    "Islamabad",
    "Rawalpindi",
    "Quetta",
    "Peshawar",
  ];

  const qualificationOptions = [
    "Select Qualification",
    "Matriculation",
    "Intermediate",
    "Bachelor's Degree",
    "Master's Degree",
    "PhD",
    "Diploma",
  ];

  const programmingPositions = ["frontend", "backend", "fullstack"];
  const isProgrammingRole = programmingPositions.includes(formData.position);

  const handleChange = (e) => {
    const { name, value, type, checked, files } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]:
        type === "checkbox" ? checked : type === "file" ? files[0] : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log(formData);
    alert("Application submitted!");

    setFormData({
      fullName: "",
      fatherName: "",
      address: "",
      email: "",
      phone: "",
      maritalStatus: "",
      gender: "",
      area: "",
      dateOfBirth: "",
      cnic: "",
      qualification: "",
      position: "",
      resume: null,
      linkedIn: "",
      portfolio: "",
      github: "",
      skills: "",
      working: false,
      jobTitle: "",
      salary: "",
      noticePeriod: "",
      availability: "",
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-6">
      <form
        onSubmit={handleSubmit}
        className="bg-white shadow-lg rounded-lg max-w-3xl w-full p-8 space-y-6"
      >
        <h2 className="text-3xl font-extrabold text-center text-indigo-700 mb-8">
          Job Application Form
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Full Name */}
          <FloatingLabelInput
            label="Full Name"
            name="fullName"
            value={formData.fullName}
            onChange={handleChange}
            required
          />

          {/* Father's Name */}
          <FloatingLabelInput
            label="Father's Name"
            name="fatherName"
            value={formData.fatherName}
            onChange={handleChange}
            required
          />

          {/* Address */}
          <div className="md:col-span-2">
            <FloatingLabelTextarea
              label="Address"
              name="address"
              value={formData.address}
              onChange={handleChange}
              required
              rows={1}
            />
          </div>

          {/* Email */}
          <FloatingLabelInput
            label="Email"
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            required
          />

          {/* Phone */}
          <FloatingLabelInput
            label="Phone Number"
            name="phone"
            type="tel"
            value={formData.phone}
            onChange={handleChange}
            required
          />

          {/* Marital Status */}
          <FloatingLabelSelect
            label="Marital Status"
            name="maritalStatus"
            value={formData.maritalStatus}
            onChange={handleChange}
            required
            options={["Select", "Single", "Married", "Divorced"]}
          />

          {/* Gender */}
          <FloatingLabelSelect
            label="Gender"
            name="gender"
            value={formData.gender}
            onChange={handleChange}
            required
            options={["Select", "Male", "Female"]}
          />

          {/* Area */}
          <FloatingLabelSelect
            label="Area"
            name="area"
            value={formData.area}
            onChange={handleChange}
            required
            options={areaOptions}
          />

          {/* Date of Birth */}
          <FloatingLabelInput
            label="Date of Birth"
            name="dateOfBirth"
            type="date"
            value={formData.dateOfBirth}
            onChange={handleChange}
            required
          />

          {/* CNIC */}
          <FloatingLabelInput
            label="CNIC Number"
            name="cnic"
            value={formData.cnic}
            onChange={handleChange}
            required
          />

          {/* Qualification */}
          <FloatingLabelSelect
            label="Qualification"
            name="qualification"
            value={formData.qualification}
            onChange={handleChange}
            required
            options={qualificationOptions}
          />

          {/* Resume Upload */}
          <FileInput
            label="Upload Resume"
            name="resume"
            value={formData.resume}
            onChange={handleChange}
            accept=".pdf,.doc,.docx"
          />

          {/* Position Applied For */}
          <FloatingLabelSelect
            label="Position Applied For"
            name="position"
            value={formData.position}
            onChange={handleChange}
            required
            options={["Select", "frontend", "backend", "fullstack", "designer"]}
          />

          {/* LinkedIn */}
          <FloatingLabelInput
            label="LinkedIn Profile URL"
            name="linkedIn"
            type="url"
            value={formData.linkedIn}
            onChange={handleChange}
            required
          />

          {/* Portfolio */}
          <FloatingLabelInput
            label="Portfolio Website URL"
            name="portfolio"
            type="url"
            value={formData.portfolio}
            onChange={handleChange}
            required
          />

          {/* GitHub (conditional) */}
          {isProgrammingRole && (
            <FloatingLabelInput
              label="GitHub Profile URL"
              name="github"
              type="url"
              value={formData.github}
              onChange={handleChange}
              required
            />
          )}

          {/* Skills */}
          <div className="md:col-span-2">
            <FloatingLabelTextarea
              label="Skills (comma separated)"
              name="skills"
              value={formData.skills}
              onChange={handleChange}
              required
              rows={1}
            />
          </div>

          {/* Currently Working Toggle */}
          <div className="md:col-span-2">
            <ToggleSwitch
              label="Currently Working"
              checked={formData.working}
              onChange={(e) =>
                setFormData((prev) => ({ ...prev, working: e.target.checked }))
              }
              id="working"
            />
          </div>

          {/* Current Job Details - conditional */}
          {formData.working && (
            <>
              <FloatingLabelInput
                label="Current Job Title"
                name="jobTitle"
                value={formData.jobTitle}
                onChange={handleChange}
                required
              />

              <FloatingLabelInput
                label="Current Salary"
                name="salary"
                value={formData.salary}
                onChange={handleChange}
              />
            </>
          )}

          {/* Notice Period */}
          <FloatingLabelInput
            label="Notice Period"
            name="noticePeriod"
            value={formData.noticePeriod}
            onChange={handleChange}
            required
          />

          {/* Availability Date */}
          <FloatingLabelInput
            label="Availability Date"
            name="availability"
            type="date"
            value={formData.availability}
            onChange={handleChange}
            required
          />
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 rounded-md transition duration-300"
        >
          Submit Application
        </button>
      </form>
    </div>
  );
};

export default App;