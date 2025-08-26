import React, { useState } from "react";
import { ChevronLeft, ChevronRight, Upload, CheckCircle } from "lucide-react";

const DRDOApplicationForm = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    fullName: "",
    fatherName: "",
    motherName: "",
    gender: "",
    dateOfBirth: "",
    positionAppliedFor: "", // Changed from category
    casteCategory: "", // Added for the second dropdown
    addressLine1: "",
    addressLine2: "",
    city: "",
    state: "",
    pinCode: "",
    mobile: "",
    landline: "",
    email: "",
    highestQualification: "",
    degree: "",
    subject: "",
    boardUniversity: "",
    yearOfPassing: "",
    percentage: "",
    testQualified: "",
    netGateYear: "",
    totalExperience: "",
    workExperience: [
      {
        organization: "",
        post: "",
        location: "",
        fromDate: "",
        toDate: "",
        duties: "",
      },
    ],
    discipline: "",
  });

  // NEW: State to hold the photograph file object
  const [photographFile, setPhotographFile] = useState(null);
  const totalSteps = 6;

  const updateFormData = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleFileChange = (e) => {
    setPhotographFile(e.target.files[0]);
  };

  const addWorkExperience = () => {
    setFormData((prev) => ({
      ...prev,
      workExperience: [
        ...prev.workExperience,
        {
          organization: "",
          post: "",
          location: "",
          fromDate: "",
          toDate: "",
          duties: "",
        },
      ],
    }));
  };

  const updateWorkExperience = (index, field, value) => {
    setFormData((prev) => ({
      ...prev,
      workExperience: prev.workExperience.map((exp, i) =>
        i === index ? { ...exp, [field]: value } : exp
      ),
    }));
  };

  const nextStep = () => {
    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const renderProgressBar = () => (
    <div className="mb-6 sm:mb-8">
      <div className="flex items-center justify-between mb-3">
        {[1, 2, 3, 4, 5, 6].map((step) => (
          <div key={step} className="flex flex-col items-center flex-1">
            <div
              className={`w-6 h-6 sm:w-8 sm:h-8 rounded-full flex items-center justify-center text-xs sm:text-sm font-medium
              ${
                step <= currentStep
                  ? "bg-blue-900 text-white"
                  : "bg-gray-300 text-gray-600"
              }`}
            >
              {step < currentStep ? (
                <CheckCircle className="w-3 h-3 sm:w-5 sm:h-5" />
              ) : (
                step
              )}
            </div>
            <span className="text-xs mt-1 text-gray-600 text-center px-1 hidden sm:block">
              {step === 1 && "Basic Info"}
              {step === 2 && "Contact"}
              {step === 3 && "Education"}
              {step === 4 && "Tests"}
              {step === 5 && "Experience"}
              {step === 6 && "Review"}
            </span>
            <span className="text-xs mt-1 text-gray-600 text-center px-1 sm:hidden">
              {step === 1 && "Basic"}
              {step === 2 && "Contact"}
              {step === 3 && "Education"}
              {step === 4 && "Tests"}
              {step === 5 && "Work"}
              {step === 6 && "Review"}
            </span>
          </div>
        ))}
      </div>
      <div className="w-full bg-gray-200 rounded-full h-2">
        <div
          className="bg-blue-900 h-2 rounded-full transition-all duration-300"
          style={{ width: `${(currentStep / totalSteps) * 100}%` }}
        ></div>
      </div>
    </div>
  );

  const renderStep1 = () => (
    <div className="space-y-4 sm:space-y-6">
      <h2 className="text-xl sm:text-2xl font-bold text-blue-900 mb-4 sm:mb-6">
        Personal Information
      </h2>

      <div className="space-y-4 sm:grid sm:grid-cols-2 sm:gap-6 sm:space-y-0">
        <div className="sm:col-span-2">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Full Name (in BLOCK letters) *
          </label>
          <input
            type="text"
            value={formData.fullName}
            onChange={(e) =>
              updateFormData("fullName", e.target.value.toUpperCase())
            }
            className="w-full px-3 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-900 text-base"
            placeholder="Enter your full name"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Father's Name *
          </label>
          <input
            type="text"
            value={formData.fatherName}
            onChange={(e) => updateFormData("fatherName", e.target.value)}
            className="w-full px-3 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-900 text-base"
            placeholder="Enter father's name"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Mother's Name *
          </label>
          <input
            type="text"
            value={formData.motherName}
            onChange={(e) => updateFormData("motherName", e.target.value)}
            className="w-full px-3 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-900 text-base"
            placeholder="Enter mother's name"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Gender *
          </label>
          <select
            value={formData.gender}
            onChange={(e) => updateFormData("gender", e.target.value)}
            className="w-full px-3 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-900 text-base"
          >
            <option value="">Select Gender</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
            <option value="Other">Other</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Date of Birth (DD/MM/YYYY) *
          </label>
          <input
            type="date"
            value={formData.dateOfBirth}
            onChange={(e) => updateFormData("dateOfBirth", e.target.value)}
            className="w-full px-3 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-900 text-base"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Application for *
          </label>
          <select
            value={formData.positionAppliedFor}
            onChange={(e) =>
              updateFormData("positionAppliedFor", e.target.value)
            }
            className="w-full px-3 py-3 border border-gray-300 rounded-md ..."
          >
            <option value="">Select Role</option>
            <option value="Research Associate">Research Associate</option>
            <option value="JRF (DRDO Fellowship)">JRF (DRDO Fellowship)</option>
            <option value="JRF (Own Fellowship)">JRF (Own Fellowship)</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Category *
          </label>
          <select
            value={formData.casteCategory}
            onChange={(e) => updateFormData("casteCategory", e.target.value)}
            className="w-full px-3 py-3 border border-gray-300 rounded-md ..."
          >
            <option value="">Select Category</option>
            <option value="General">General</option>
            <option value="OBC">OBC</option>
            <option value="SC">SC</option>
            <option value="ST">ST</option>
            <option value="PH">PH</option>
          </select>
        </div>
      </div>

      <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 sm:p-6 text-center">
        <label htmlFor="photograph-upload" className="cursor-pointer">
          <Upload className="mx-auto h-8 w-8 sm:h-12 sm:w-12 text-gray-400 mb-2 sm:mb-4" />
          <p className="text-sm text-gray-600">
            {photographFile
              ? photographFile.name
              : "Click above to upload your photograph"}
          </p>
          <p className="text-xs text-gray-500 mt-1">
            Supported formats: JPG, PNG (Max 2MB)
          </p>
        </label>
        <input
          id="photograph-upload"
          type="file"
          className="hidden"
          accept="image/png, image/jpeg"
          onChange={handleFileChange}
        />
      </div>
    </div>
  );

  const renderStep2 = () => (
    <div className="space-y-4 sm:space-y-6">
      <h2 className="text-xl sm:text-2xl font-bold text-blue-900 mb-4 sm:mb-6">
        Contact Information
      </h2>

      <div className="space-y-4 sm:grid sm:grid-cols-2 sm:gap-6 sm:space-y-0">
        <div className="sm:col-span-2">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Address Line 1 *
          </label>
          <input
            type="text"
            value={formData.addressLine1}
            onChange={(e) => updateFormData("addressLine1", e.target.value)}
            className="w-full px-3 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-900 text-base"
            placeholder="Enter address line 1"
          />
        </div>

        <div className="sm:col-span-2">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Address Line 2
          </label>
          <input
            type="text"
            value={formData.addressLine2}
            onChange={(e) => updateFormData("addressLine2", e.target.value)}
            className="w-full px-3 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-900 text-base"
            placeholder="Enter address line 2"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            City *
          </label>
          <input
            type="text"
            value={formData.city}
            onChange={(e) => updateFormData("city", e.target.value)}
            className="w-full px-3 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-900 text-base"
            placeholder="Enter city"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            State *
          </label>
          <input
            type="text"
            value={formData.state}
            onChange={(e) => updateFormData("state", e.target.value)}
            className="w-full px-3 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-900 text-base"
            placeholder="Enter state"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Pin Code *
          </label>
          <input
            type="text"
            value={formData.pinCode}
            onChange={(e) => updateFormData("pinCode", e.target.value)}
            className="w-full px-3 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-900 text-base"
            placeholder="Enter pin code"
            maxLength="6"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Mobile Number *
          </label>
          <input
            type="tel"
            value={formData.mobile}
            onChange={(e) => updateFormData("mobile", e.target.value)}
            className="w-full px-3 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-900 text-base"
            placeholder="Enter mobile number"
            maxLength="10"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Landline Number
          </label>
          <input
            type="tel"
            value={formData.landline}
            onChange={(e) => updateFormData("landline", e.target.value)}
            className="w-full px-3 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-900 text-base"
            placeholder="Enter landline number"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Email ID *
          </label>
          <input
            type="email"
            value={formData.email}
            onChange={(e) => updateFormData("email", e.target.value)}
            className="w-full px-3 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-900 text-base"
            placeholder="Enter email address"
          />
        </div>
      </div>
    </div>
  );

  const renderStep3 = () => (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-blue-900 mb-6">
        Educational Qualifications
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Highest Relevant Educational Qualification *
          </label>
          <select
            value={formData.highestQualification}
            onChange={(e) =>
              updateFormData("highestQualification", e.target.value)
            }
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-900"
          >
            <option value="">Select Qualification</option>
            <option value="B.Tech">B.Tech</option>
            <option value="M.Tech">M.Tech</option>
            <option value="M.Sc">M.Sc</option>
            <option value="PhD">PhD</option>
            <option value="Other">Other</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Degree *
          </label>
          <input
            type="text"
            value={formData.degree}
            onChange={(e) => updateFormData("degree", e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-900"
            placeholder="Enter degree"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Subject/Specialization *
          </label>
          <input
            type="text"
            value={formData.subject}
            onChange={(e) => updateFormData("subject", e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-900"
            placeholder="Enter subject/specialization"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Board/University *
          </label>
          <input
            type="text"
            value={formData.boardUniversity}
            onChange={(e) => updateFormData("boardUniversity", e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-900"
            placeholder="Enter board/university name"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Year of Passing *
          </label>
          <input
            type="number"
            value={formData.yearOfPassing}
            onChange={(e) => updateFormData("yearOfPassing", e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-900"
            placeholder="Enter year of passing"
            min="1950"
            max="2025"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Percentage (%) / GPA *
          </label>
          <input
            type="text"
            value={formData.percentage}
            onChange={(e) => updateFormData("percentage", e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-900"
            placeholder="Enter percentage or GPA"
          />
        </div>
      </div>
    </div>
  );

  const renderStep4 = () => (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-blue-900 mb-6">
        Test Qualifications
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Which test you have qualified? *
          </label>
          <div className="space-y-2">
            <label className="flex items-center">
              <input
                type="radio"
                name="testQualified"
                value="NET"
                checked={formData.testQualified === "NET"}
                onChange={(e) =>
                  updateFormData("testQualified", e.target.value)
                }
                className="mr-2"
              />
              NET
            </label>
            <label className="flex items-center">
              <input
                type="radio"
                name="testQualified"
                value="GATE"
                checked={formData.testQualified === "GATE"}
                onChange={(e) =>
                  updateFormData("testQualified", e.target.value)
                }
                className="mr-2"
              />
              GATE
            </label>
            <label className="flex items-center">
              <input
                type="radio"
                name="testQualified"
                value="Both NET & GATE"
                checked={formData.testQualified === "Both NET & GATE"}
                onChange={(e) =>
                  updateFormData("testQualified", e.target.value)
                }
                className="mr-2"
              />
              Both NET & GATE
            </label>
            <label className="flex items-center">
              <input
                type="radio"
                name="testQualified"
                value="NET (Fellowship)"
                checked={formData.testQualified === "NET (Fellowship)"}
                onChange={(e) =>
                  updateFormData("testQualified", e.target.value)
                }
                className="mr-2"
              />
              NET (Fellowship)
            </label>
            <label className="flex items-center">
              <input
                type="radio"
                name="testQualified"
                value="NET (Lectureship)"
                checked={formData.testQualified === "NET (Lectureship)"}
                onChange={(e) =>
                  updateFormData("testQualified", e.target.value)
                }
                className="mr-2"
              />
              NET (Lectureship)
            </label>
            <label className="flex items-center">
              <input
                type="radio"
                name="testQualified"
                value="Neither NET nor GATE"
                checked={formData.testQualified === "Neither NET nor GATE"}
                onChange={(e) =>
                  updateFormData("testQualified", e.target.value)
                }
                className="mr-2"
              />
              Neither NET nor GATE
            </label>
          </div>
        </div>

        {formData.testQualified &&
          formData.testQualified !== "Neither NET nor GATE" && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Year of qualifying NET/GATE *
              </label>
              <input
                type="number"
                value={formData.netGateYear}
                onChange={(e) => updateFormData("netGateYear", e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-900"
                placeholder="Enter year"
                min="2000"
                max="2025"
              />
            </div>
          )}
      </div>
    </div>
  );

  const renderStep5 = () => (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-blue-900 mb-6">Work Experience</h2>

      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Total Work Experience *
        </label>
        <div className="flex space-x-4">
          <label className="flex items-center">
            <input
              type="radio"
              name="totalExperience"
              value="<1 Years"
              checked={formData.totalExperience === "<1 Years"}
              onChange={(e) =>
                updateFormData("totalExperience", e.target.value)
              }
              className="mr-2"
            />
            {"<1 Years"}
          </label>
          <label className="flex items-center">
            <input
              type="radio"
              name="totalExperience"
              value="1-3 Years"
              checked={formData.totalExperience === "1-3 Years"}
              onChange={(e) =>
                updateFormData("totalExperience", e.target.value)
              }
              className="mr-2"
            />
            1-3 Years
          </label>
          <label className="flex items-center">
            <input
              type="radio"
              name="totalExperience"
              value="Between 3 Years & 1 Year"
              checked={formData.totalExperience === "Between 3 Years & 1 Year"}
              onChange={(e) =>
                updateFormData("totalExperience", e.target.value)
              }
              className="mr-2"
            />
            Between 3 Years & 1 Year
          </label>
        </div>
      </div>

      {formData.workExperience.map((exp, index) => (
        <div
          key={index}
          className="border border-gray-300 rounded-lg p-4 space-y-4"
        >
          <h3 className="font-medium text-gray-900">
            Work Experience {index + 1}
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Details of Organization/Company
              </label>
              <input
                type="text"
                value={exp.organization}
                onChange={(e) =>
                  updateWorkExperience(index, "organization", e.target.value)
                }
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-900"
                placeholder="Enter organization name"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Name of Post
              </label>
              <input
                type="text"
                value={exp.post}
                onChange={(e) =>
                  updateWorkExperience(index, "post", e.target.value)
                }
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-900"
                placeholder="Enter post name"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Location
              </label>
              <input
                type="text"
                value={exp.location}
                onChange={(e) =>
                  updateWorkExperience(index, "location", e.target.value)
                }
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-900"
                placeholder="Enter location"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                From Date
              </label>
              <input
                type="date"
                value={exp.fromDate}
                onChange={(e) =>
                  updateWorkExperience(index, "fromDate", e.target.value)
                }
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-900"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                To Date
              </label>
              <input
                type="date"
                value={exp.toDate}
                onChange={(e) =>
                  updateWorkExperience(index, "toDate", e.target.value)
                }
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-900"
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Nature of duties performed
              </label>
              <textarea
                value={exp.duties}
                onChange={(e) =>
                  updateWorkExperience(index, "duties", e.target.value)
                }
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-900"
                placeholder="Describe the duties performed"
                rows="3"
              />
            </div>
          </div>
        </div>
      ))}

      <button
        type="button"
        onClick={addWorkExperience}
        className="px-4 py-2 bg-blue-100 text-blue-900 rounded-md hover:bg-blue-200 transition-colors"
      >
        Add More Experience
      </button>
    </div>
  );

  const renderStep6 = () => (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-blue-900 mb-6">Review & Submit</h2>

      <div className="bg-gray-50 rounded-lg p-6 space-y-4">
        <h3 className="font-semibold text-lg text-gray-900">
          Application Summary
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
          <div>
            <strong>Name:</strong> {formData.fullName}
          </div>
          <div>
            <strong>Email:</strong> {formData.email}
          </div>
          <div>
            <strong>Mobile:</strong> {formData.mobile}
          </div>
          <div>
            <strong>Qualification:</strong> {formData.highestQualification}
          </div>
          <div>
            <strong>Test Qualified:</strong> {formData.testQualified}
          </div>
          <div>
            <strong>Experience:</strong> {formData.totalExperience}
          </div>
        </div>
      </div>

      <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4">
        <div className="flex">
          <div className="ml-3">
            <p className="text-sm text-yellow-700">
              <strong>Important Note:</strong> Please email the soft copy of the
              duly filled Application Form only to
              <strong> hrd.sspl@gov.in</strong> by June, 2025
            </p>
          </div>
        </div>
      </div>

      <div className="flex items-center space-x-2">
        <input type="checkbox" id="declaration" className="rounded" />
        <label htmlFor="declaration" className="text-sm text-gray-700">
          I hereby declare that all the information provided is true and correct
          to the best of my knowledge.
        </label>
      </div>
    </div>
  );

  const handleSubmit = async () => {
    if (!photographFile) {
      alert("Please upload your photograph before submitting.");
      return;
    }

    const data = new FormData();
    // Append the file
    data.append("photograph", photographFile);

    // Append all other form fields as strings
    for (const key in formData) {
      if (key === "workExperience") {
        // The workExperience array must be stringified to be sent in FormData
        data.append(key, JSON.stringify(formData[key]));
      } else {
        data.append(key, formData[key]);
      }
    }

    try {
      const response = await fetch(
        `${import.meta.env.VITE_API_BASE_URL}/api/applications/submit`,
        {
          method: "POST",
          // DO NOT set 'Content-Type' header. The browser will do it for you with the correct boundary.
          body: data,
        }
      );

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(
          errorData.message || "Failed to submit the application."
        );
      }

      const result = await response.json();
      console.log("Submission successful:", result);
      alert(
        "Form submitted successfully! Please also remember to email the form to hrd.sspl@gov.in"
      );
    } catch (error) {
      console.error("Submission Error:", error);
      alert(`There was an error submitting your application: ${error.message}`);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-blue-900 text-white p-4 sm:p-6">
        <div className="max-w-4xl mx-auto flex items-center space-x-3 sm:space-x-4">
          <div className="w-12 h-12 sm:w-16 sm:h-16 bg-white rounded-full flex items-center justify-center flex-shrink-0">
            <span className="text-blue-900 font-bold text-xs sm:text-sm">
              DRDO
            </span>
          </div>
          <div className="min-w-0">
            <h1 className="text-lg sm:text-2xl font-bold leading-tight">
              Defence Research & Development Organization
            </h1>
            <p className="text-blue-100 text-sm sm:text-base">
              Application for Junior Research Fellow / Research Associate
            </p>
            <p className="text-blue-100 text-xs sm:text-sm">
              Solid State Physics Laboratory (SSPL), Timarpur, Delhi 110054
            </p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto py-4 sm:py-8 px-4 sm:px-6">
        {renderProgressBar()}

        <div className="bg-white rounded-lg shadow-lg p-4 sm:p-8">
          {currentStep === 1 && renderStep1()}
          {currentStep === 2 && renderStep2()}
          {currentStep === 3 && renderStep3()}
          {currentStep === 4 && renderStep4()}
          {currentStep === 5 && renderStep5()}
          {currentStep === 6 && renderStep6()}

          {/* Navigation Buttons */}
          <div className="flex justify-between mt-6 sm:mt-8 pt-4 sm:pt-6 border-t border-gray-200">
            <button
              onClick={prevStep}
              disabled={currentStep === 1}
              className={`flex items-center px-4 sm:px-6 py-3 rounded-md transition-colors text-sm sm:text-base ${
                currentStep === 1
                  ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                  : "bg-gray-600 text-white hover:bg-gray-700"
              }`}
            >
              <ChevronLeft className="w-4 h-4 mr-1 sm:mr-2" />
              Previous
            </button>

            {currentStep < totalSteps ? (
              <button
                onClick={nextStep}
                className="flex items-center px-4 sm:px-6 py-3 bg-blue-900 text-white rounded-md hover:bg-blue-800 transition-colors text-sm sm:text-base"
              >
                Next
                <ChevronRight className="w-4 h-4 ml-1 sm:ml-2" />
              </button>
            ) : (
              <button
                // UPDATED: Change the onClick handler here
                onClick={handleSubmit}
                className="flex items-center px-4 sm:px-6 py-3 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors text-sm sm:text-base"
              >
                <span className="hidden sm:inline">Submit Application</span>
                <span className="sm:hidden">Submit</span>
                <CheckCircle className="w-4 h-4 ml-1 sm:ml-2" />
              </button>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-6 sm:mt-8 text-xs sm:text-sm text-gray-600 px-4">
          <p>© 2025 Defence Research & Development Organization</p>
          <p>For technical support, contact: support@drdo.gov.in</p>
        </div>
      </div>
    </div>
  );
};

export default DRDOApplicationForm;
