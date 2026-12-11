type Field = { label: string; value: string };

// Label (medium) over value (regular), 42px per group
export default function PassFields({ fields }: { fields: Field[] }) {
  return (
    <dl className="space-y-[10px] text-[14px] leading-[16px]">
      {fields.map((f) => (
        <div key={f.label}>
          <dt className="font-medium">{f.label}</dt>
          <dd>{f.value}</dd>
        </div>
      ))}
    </dl>
  );
}
