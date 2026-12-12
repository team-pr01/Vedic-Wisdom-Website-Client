/* eslint-disable no-case-declarations */
/* eslint-disable @typescript-eslint/no-explicit-any */
import { useState } from "react";
import { useForm } from "react-hook-form";
import Modal from "../../../../Reusable/Modal/Modal";
import Button from "../../../../Reusable/Button/Button";
import { ICONS } from "../../../../../assets";
import CompanyInfoStep from "./CompanyInfoStep/CompanyInfoStep";
import JobDetailsStep from "./JobDetailsStep/JobDetailsStep";
import SuccessStep from "./SuccessStep/SuccessStep";
import { usePostJobMutation } from "../../../../../redux/Features/Job/jobApi";

interface PostJobModalProps {
  isModalOpen: boolean;
  setIsModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
}

export interface CompanyInfo {
  hiringType: "company" | "individual";
  companyName: string;
  companyAddress: string;
  contactNumber: string;
  officialEmail: string;
  website?: string;
  facebook?: string;
  instagram?: string;
  linkedin?: string;
  companyLogo: File | null;
}

export interface JobDetails {
  jobTitle: string;
  paidType: "paid" | "unpaid";
  jobType: string;
  mode: string;
  country: string;
  state: string;
  city: string;
  area: string;
  educationLevel: string;
  currency: string;
  minimum: string;
  maximum: string;
  experienceLevel: string;
  jobDescription: string;
  requiredSkills: string[];
  responsibilities: string[];
  qualifications: string[];
  applicationDeadline: string;
  vacancies: string;
  termsAccepted: boolean;
}

export type FormData = CompanyInfo & JobDetails;

const PostJobModal = ({ isModalOpen, setIsModalOpen }: PostJobModalProps) => {
  const [currentStep, setCurrentStep] = useState(1);
  const [companyLogo, setCompanyLogo] = useState<File | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const [country, setCountry] = useState<any>(null);
  const [state, setState] = useState<any>(null);
  const [city, setCity] = useState<any>(null);

  const [postJob, { isLoading }] = usePostJobMutation();

  const {
    register,
    formState: { errors },
    handleSubmit,
    trigger,
    watch,
    setValue,
    reset,
    setError,
  } = useForm<FormData>({
    defaultValues: {
      hiringType: "company",
      paidType: "paid",
      jobType: "",
      mode: "",
      educationLevel: "",
      experienceLevel: "",
      termsAccepted: false,
    },
  });

  const totalSteps = 2;

  const steps = [
    { number: 1, label: "Company Info" },
    { number: 2, label: "Job Details" },
  ];

  // Validate current step before proceeding
  const validateStep = async (step: number): Promise<boolean> => {
    switch (step) {
      case 1:
        return await trigger([
          "companyName",
          "companyAddress",
          "contactNumber",
          "officialEmail",
        ]);
      case 2:
        const isBasicValid = await trigger([
          "jobTitle",
          "paidType",
          "jobType",
          "mode",
          "currency",
          "minimum",
          "maximum",
          "experienceLevel",
          "jobDescription",
          "requiredSkills",
          "applicationDeadline",
          "vacancies",
          "termsAccepted",
        ]);

        const hasSkills = (watch("requiredSkills") || []).length > 0;
        const hasResponsibilities =
          (watch("responsibilities") || []).length > 0;
        const hasQualifications = (watch("qualifications") || []).length > 0;

        if (!hasSkills) {
          setError("requiredSkills", {
            message: "At least one skill is required",
          });
        }
        if (!hasResponsibilities) {
          setError("responsibilities", {
            message: "At least one responsibility is required",
          });
        }
        if (!hasQualifications) {
          setError("qualifications", {
            message: "At least one qualification is required",
          });
        }
        return (
          isBasicValid && hasSkills && hasResponsibilities && hasQualifications
        );
      default:
        return true;
    }
  };

  const handleNextStep = async () => {
    const isValid = await validateStep(currentStep);
    if (isValid) {
      setCurrentStep(currentStep + 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handlePrevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const onSubmit = async (data: FormData) => {
    try {
      const formData = new FormData();

      // 1. Basic Job Details
      formData.append("title", data.jobTitle);
      formData.append("description", data.jobDescription);

      // Map frontend string to backend ENUM
      const jobTypeMap: any = {
        "Full-Time": "fullTime",
        "Part-Time": "partTime",
        Contract: "contractual",
        Internship: "internship",
      };
      formData.append("jobType", jobTypeMap[data.jobType] || "fullTime");

      // Map frontend string to backend ENUM
      formData.append("workMode", data.mode.toLowerCase());

      formData.append("educationLevel", data.educationLevel);
      formData.append("experienceLevel", data.experienceLevel);
      formData.append("requiredSkills", JSON.stringify(data.requiredSkills));
      formData.append(
        "responsibilities",
        JSON.stringify(data.responsibilities),
      );

      formData.append("qualifications", JSON.stringify(data.qualifications));

      formData.append("applicationDeadline", data.applicationDeadline);
      formData.append("vacancy", data.vacancies);

      // 2. Nested Salary Object (Must be stringified for FormData)
      const salary = {
        minimum: Number(data.minimum),
        maximum: Number(data.maximum),
        currency: data.currency || "BDT", // Fallback if not provided
      };
      formData.append("salary", JSON.stringify(salary));

      const company = {
        name: data.companyName,
        phoneNumber: data.contactNumber,
        email: data.officialEmail,
        website: data.website || "",
        socialMedia: {
          facebook: data.facebook || "",
          instagram: data.instagram || "",
          linkedin: data.linkedin || "",
        },
        location: {
          address: data.companyAddress || "N/A",
          city: city?.label || "N/A", 
      state: state?.label || "N/A",
      country: country?.label || "N/A",

        },
      };
      formData.append("company", JSON.stringify(company));

      // 4. Append File
      if (companyLogo) {
        formData.append("file", companyLogo);
      }

      // Simulate API call for now
      await new Promise((resolve) => setTimeout(resolve, 1500));

      const response = await postJob(formData).unwrap();

      if (response?.success) {
        setIsSubmitted(true);
        reset();
        setCompanyLogo(null);
      }
    } catch (error) {
      console.error("Error submitting form:", error);
    }
  };

  const handleClose = () => {
    setIsModalOpen(false);
    setTimeout(() => {
      setIsSubmitted(false);
      setCurrentStep(1);
    }, 300);
  };

  // Success Content
  if (isSubmitted) {
    return (
      <Modal isModalOpen={isModalOpen} setIsModalOpen={handleClose}>
        <SuccessStep setIsModalOpen={setIsModalOpen} />
      </Modal>
    );
  }

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <CompanyInfoStep
            register={register}
            errors={errors}
            watch={watch}
            setValue={setValue}
            companyLogo={companyLogo}
            setCompanyLogo={setCompanyLogo}
            handleFileUpload={(e) => {
              if (e.target.files && e.target.files[0]) {
                setCompanyLogo(e.target.files[0]);
              }
            }}
            removeFile={() => setCompanyLogo(null)}
            setState={setState}
            setCity={setCity}
            country={country}
            setCountry={setCountry}
            state={state}
            city={city}
          />
        );
      case 2:
        return (
          <JobDetailsStep
            register={register}
            errors={errors}
            watch={watch}
            setValue={setValue}
          />
        );
      default:
        return null;
    }
  };

  return (
    <Modal
      width="w-[90%] lg:w-[80%] xl:w-[60%] 2xl:w-[40%]"
      isModalOpen={isModalOpen}
      setIsModalOpen={handleClose}
    >
      <div>
        {/* Progress Steps */}
        <div className="flex items-center justify-center gap-5 mt-7 mb-6">
          {steps.map((step, index) => (
            <div key={step.number} className="flex items-center">
              <div className="flex flex-col items-center">
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-colors ${
                    currentStep >= step.number
                      ? "bg-primary-10 text-white"
                      : "bg-neutral-30 text-neutral-60"
                  }`}
                >
                  {step.number}
                </div>
                <span
                  className={`text-[10px] mt-1 font-medium ${
                    currentStep >= step.number
                      ? "text-primary-10"
                      : "text-neutral-60"
                  }`}
                >
                  {step.label}
                </span>
              </div>
              {index < steps.length - 1 && (
                <div
                  className={`w-15 h-0.5 mx-1 ${
                    currentStep > step.number
                      ? "bg-primary-10"
                      : "bg-neutral-55"
                  }`}
                />
              )}
            </div>
          ))}
        </div>

        <form onSubmit={handleSubmit(onSubmit)}>
          {renderStep()}

          {/* Navigation Buttons */}
          <div className="flex items-center gap-3 md:gap-4 justify-end mt-6 pt-4 border-t border-neutral-20">
            <Button
              type="button"
              label="Previous"
              variant="secondary"
              onClick={handlePrevStep}
              className={`w-[50%] sm:w-auto ${currentStep === 1 ? "invisible" : ""}`}
            />
            <div className="flex gap-3">
              {currentStep === totalSteps ? (
                <Button
                  type="submit"
                  label={isLoading ? "Submitting..." : "Submit"}
                  className="px-8 w-full sm:w-auto"
                  rightIcon={!isLoading && ICONS.arrowRight}
                  isDisabled={isLoading}
                  isLoading={isLoading}
                />
              ) : (
                <Button
                  type="button"
                  label="Next"
                  className="px-8 w-full sm:w-auto"
                  onClick={handleNextStep}
                  rightIcon={ICONS.arrowRight}
                />
              )}
            </div>
          </div>
        </form>
      </div>
    </Modal>
  );
};

export default PostJobModal;
