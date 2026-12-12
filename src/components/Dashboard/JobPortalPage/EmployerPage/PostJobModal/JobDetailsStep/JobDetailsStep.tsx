/* eslint-disable @typescript-eslint/no-explicit-any */
import TextInput from "../../../../../Reusable/TextInput/TextInput";
import Textarea from "../../../../../Reusable/TextArea/TextArea";
import TagInput from "../../../../../Reusable/TagInput/TagInput";

interface JobDetailsStepProps {
  register: any;
  errors: any;
  watch: any;
  setValue: any;
}

const JobDetailsStep = ({
  register,
  errors,
  watch,
  setValue
}: JobDetailsStepProps) => {
  const requiredSkills = watch("requiredSkills") || [];
  const responsibilities = watch("responsibilities") || [];
  const qualifications = watch("qualifications") || [];
  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-lg md:text-xl font-bold text-neutral-90">Post a New Job</h2>
        <p className="text-sm text-neutral-60 mt-0.5">
          Fill in the job details below
        </p>
      </div>

      {/* Job Title */}
      <TextInput
        label="Job Title"
        placeholder="Enter job title"
        error={errors.jobTitle}
        {...register("jobTitle", {
          required: "Job title is required",
        })}
      />

      {/* Mode & Job Type - Side by Side */}
      <div className="flex flex-col md:flex-row gap-5">
        {/* Mode */}
        <div>
          <label className="text-neutral-10 text-sm font-medium block mb-2">
            Mode <span className="text-red-500">*</span>
          </label>
          <div className="flex flex-wrap gap-2">
            {["Remote", "Onsite", "Hybrid"].map((mode) => (
              <label
                key={mode}
                className={`px-4 py-1.5 rounded-full border-2 cursor-pointer transition-all duration-300 text-sm ${
                  watch("mode") === mode
                    ? "border-primary-10 bg-primary-10/10 text-primary-10"
                    : "border-neutral-20 hover:border-primary-10/50 text-neutral-60"
                }`}
              >
                <input
                  type="radio"
                  value={mode}
                  {...register("mode", { required: "Mode is required" })}
                  className="hidden"
                />
                {mode}
              </label>
            ))}
          </div>
          {errors.mode && (
            <span className="text-red-500 text-sm">{errors.mode.message}</span>
          )}
        </div>

        {/* Job Type */}
        <div>
          <label className="text-neutral-10 text-sm font-medium block mb-2">
            Job Type <span className="text-red-500">*</span>
          </label>
          <div className="flex flex-wrap gap-2">
            {["Full-Time", "Part-Time", "Contract", "Internship"].map(
              (type) => (
                <label
                  key={type}
                  className={`px-4 py-1.5 rounded-full border-2 cursor-pointer transition-all duration-300 text-sm ${
                    watch("jobType") === type
                      ? "border-primary-10 bg-primary-10/10 text-primary-10"
                      : "border-neutral-20 hover:border-primary-10/50 text-neutral-60"
                  }`}
                >
                  <input
                    type="radio"
                    value={type}
                    {...register("jobType", {
                      required: "Job type is required",
                    })}
                    className="hidden"
                  />
                  {type}
                </label>
              ),
            )}
          </div>
          {errors.jobType && (
            <span className="text-red-500 text-sm">
              {errors.jobType.message}
            </span>
          )}
        </div>
      </div>

      {/* Education Level */}
      <TextInput
        label="Education Level"
        placeholder="e.g. Bachelor's in Science"
        error={errors.educationLevel}
        {...register("educationLevel", {
          required: "Education level is required",
        })}
      />

      {/* Salary Range */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <TextInput
          label="Currency"
          placeholder="e.g. BDT"
          error={errors.currency}
          {...register("currency", {
            required: "Currency is required",
          })}
        />
        <TextInput
          label="Minimum Salary"
          placeholder="Min"
          type="number"
          error={errors.minimum}
          {...register("minimum", {
            required: "Minimum salary is required",
          })}
        />
        <TextInput
          label="Maximum Salary"
          placeholder="Max"
          type="number"
          error={errors.maximum}
          {...register("maximum", {
            required: "Maximum salary is required",
          })}
        />
      </div>

      {/* Experience Level */}
      <div>
        <label className="text-neutral-10 text-sm font-medium block mb-2">
          Experience Level <span className="text-red-500">*</span>
        </label>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
          {[
            { label: "Fresher (0-1 year)", value: "fresher" },
            { label: "Junior (1-3 years)", value: "junior" },
            { label: "Mid-level (3-5 years)", value: "mid" },
            { label: "Senior (5+ years)", value: "senior" },
          ].map((exp) => (
            <label
              key={exp.value}
              className={`flex items-center gap-2 p-2.5 rounded-lg border-2 cursor-pointer transition-all duration-300 ${
                watch("experienceLevel") === exp.value
                  ? "border-primary-10 bg-primary-10/10"
                  : "border-neutral-20 hover:border-primary-10/50"
              }`}
            >
              <input
                type="radio"
                value={exp.value}
                {...register("experienceLevel", {
                  required: "Experience level is required",
                })}
                className="accent-primary-10"
              />
              <span className="text-sm text-neutral-60">{exp.label}</span>
            </label>
          ))}
        </div>
        {errors.experienceLevel && (
          <span className="text-red-500 text-sm">
            {errors.experienceLevel.message}
          </span>
        )}
      </div>

      {/* Job Description */}
      <Textarea
        label="Job Description"
        placeholder="Clearly describe the job role, responsibilities, and expectations..."
        error={errors.jobDescription}
        rows={4}
        {...register("jobDescription", {
          required: "Job description is required",
          minLength: {
            value: 50,
            message: "Description must be at least 50 characters",
          },
        })}
      />
      
      {/* Required Skills */}
      <TagInput
        label="Required Skills"
        placeholder="e.g. React, Node.js, Communication"
        tags={requiredSkills}
        setTags={(newTags) => {
          setValue("requiredSkills", newTags, { shouldValidate: true });
        }}
        error={errors.requiredSkills}
      />

      {/* 👈 Responsibilities (Tags) - Manual handling */}
      <TagInput
        label="Key Responsibilities"
        placeholder="e.g. Manage team, Write code"
        tags={responsibilities}
        setTags={(newTags) => {
          setValue("responsibilities", newTags, { shouldValidate: true });
        }}
        error={errors.responsibilities}
      />

      {/* 👈 Qualifications (Tags) - Manual handling */}
      <TagInput
        label="Qualifications"
        placeholder="e.g. BSc in CSE, 2 years experience"
        tags={qualifications}
        setTags={(newTags) => {
          setValue("qualifications", newTags, { shouldValidate: true });
        }}
        error={errors.qualifications}
      />

      {/* Application Deadline & Vacancies */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <TextInput
          label="Application Deadline"
          type="date"
          error={errors.applicationDeadline}
          {...register("applicationDeadline", {
            required: "Application deadline is required",
          })}
        />

        <TextInput
          label="Number of Vacancies"
          placeholder="01"
          type="number"
          error={errors.vacancies}
          {...register("vacancies", {
            required: "Number of vacancies is required",
            min: {
              value: 1,
              message: "At least 1 vacancy required",
            },
          })}
        />
      </div>

      {/* Terms */}
      <div className="space-y-2">
        <div className="flex items-center gap-2">
          <input
            type="checkbox"
            id="confirmInfo"
            {...register("termsAccepted", {
              required: "You must confirm the information",
            })}
            className="w-4 h-4 accent-primary-10 cursor-pointer"
          />
          <label
            htmlFor="confirmInfo"
            className="text-sm text-neutral-60 cursor-pointer"
          >
            I confirm that all information provided is accurate.
          </label>
        </div>
        <div className="flex items-center gap-2">
          <input
            type="checkbox"
            id="agreeTerms"
            {...register("termsAccepted", {
              required: "You must agree to the terms",
            })}
            className="w-4 h-4 accent-primary-10 cursor-pointer"
          />
          <label
            htmlFor="agreeTerms"
            className="text-sm text-neutral-60 cursor-pointer"
          >
            I agree to the platform's Terms & Conditions.
          </label>
        </div>
        {errors.termsAccepted && (
          <span className="text-red-500 text-sm">
            {errors.termsAccepted.message}
          </span>
        )}
      </div>

      <p className="text-xs text-neutral-40 bg-neutral-10/5 p-3 rounded-lg">
        ⚠️ After deadline passes, this job will automatically show as "Closed"
        on the platform.
      </p>
    </div>
  );
};

export default JobDetailsStep;