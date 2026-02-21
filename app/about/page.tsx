"use client";

import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";

function About() {
  const router = useRouter();
  return (
    <div>
      <h1>About Page</h1>
      <Button onClick={() => router.push("/")}>Go to Home</Button>
    </div>
  );
}

export default About;
