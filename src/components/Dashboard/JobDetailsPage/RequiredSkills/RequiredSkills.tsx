interface RequiredSkillsProps {
  requiredSkills: string[];
}

const RequiredSkills: React.FC<RequiredSkillsProps> = ({ requiredSkills }) => {
  return (
    <div className="bg-white border border-neutral-55 rounded-2xl p-4 md:p-6">
      <h3 className="text-lg font-bold text-neutral-90 mb-3">
        Required Skills
      </h3>
      <div className="flex items-center flex-wrap gap-3 text-sm text-neutral-50 leading-relaxed">
        {requiredSkills?.map((item:string, index:number) => (
            <div
              key={index}
              className="flex items-center gap-1.5 text-sm text-neutral-50"
            >
              <div className="bg-neutral-55 size-1.5 rounded-full" />
              <span>{item}</span>
            </div>
        ))}
      </div>
    </div>
  );
};

export default RequiredSkills;
