import Link from "next/link";

export default function NotFound() {
  return (
    <div>
      <h1>Task Not Found</h1>
      <p>The Task with this Id cannot be found or does not exist</p>
      <Link href="/">Return Home</Link>
    </div>
  );
}
