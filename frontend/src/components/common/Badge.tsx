interface Props {
  text: string;
  color?: "blue" | "green" | "yellow" | "red";
}

const colors = {
  blue: "bg-blue-100 text-blue-700",
  green: "bg-green-100 text-green-700",
  yellow: "bg-yellow-100 text-yellow-700",
  red: "bg-red-100 text-red-700",
};

const Badge = ({ text, color = "blue" }: Props) => {
  return (
    <span
      className={`px-3 py-1 rounded-full text-sm ${colors[color]}`}
    >
      {text}
    </span>
  );
};

export default Badge;