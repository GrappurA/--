import { GroupIcon, LabIcon, LectureIcon, PinIcon } from "./icons";
import { pairTimes, type Lesson } from "@/data/schedule";

export default function LessonCard({ lesson }: { lesson: Lesson }) {
  const isLab = lesson.type === "lab";

  return (
    <article className="flex rounded-[16px] bg-white pt-[12px] pr-4 pb-[12px] pl-[18px] shadow-[0_2px_10px_rgba(4,49,77,0.05)]">
      <div className="flex size-6 shrink-0 items-center justify-center rounded-full bg-chip text-[14px] text-[#6f7070]">
        {lesson.pair}
      </div>

      <div className="ml-3 min-w-0 flex-1">
        <p className="text-[14.5px] leading-[18px] font-medium text-muted">
          {pairTimes[lesson.pair]}
        </p>
        <h3 className="mt-[4px] text-[18px] leading-6 font-medium tracking-[-0.1px] text-subject">
          {lesson.subject}
        </h3>
        <p className="mt-[3px] text-[16px] leading-6 tracking-[0.1px] text-muted">{lesson.teacher}</p>

        <div className="mt-[3px] flex flex-wrap gap-2">
          {isLab ? (
            <Chip className="bg-lab-bg text-indigo" icon={<LabIcon size={16} />}>
              Лабораторна
            </Chip>
          ) : (
            <Chip className="bg-lecture-bg text-lecture" icon={<LectureIcon size={16} />}>
              Лекція
            </Chip>
          )}
          {lesson.subgroup && (
            <Chip className="bg-chip text-muted" icon={<GroupIcon size={15} />}>
              {lesson.subgroup}
            </Chip>
          )}
        </div>

        <div className="mt-2 flex">
          <Chip className="bg-chip text-muted" icon={<PinIcon size={15} />}>
            {lesson.room}
          </Chip>
        </div>
      </div>
    </article>
  );
}

function Chip({
  className,
  icon,
  children,
}: {
  className: string;
  icon: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <span
      className={`inline-flex h-6 items-center gap-[6px] rounded-full pr-[9px] pl-[9px] text-[12px] font-medium ${className}`}
    >
      {icon}
      {children}
    </span>
  );
}
