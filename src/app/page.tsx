// page que vai ser a rota home localhost:3000/
import { Suspense } from "react";

import GitHubProfile from "@/components/github-profile";
import LongWaitComponent from "@/components/longwait-component";

export default async function Home() {
  return (
    <div>
      <h1>Hello World</h1>

      <p>
        Lorem ipsum dolor sit amet consectetur, adipisicing elit. Molestias,
        distinctio ipsam dolor cumque ab dignissimos nemo odit adipisci deleniti
        recusandae harum? Repellat reiciendis maiores voluptatum, rem facere nam
        hic ex.
      </p>
      <Suspense fallback={<p>Carregando o long wait component</p>}>
        <LongWaitComponent />
      </Suspense>

      <Suspense fallback={<p>Carregando o github profile</p>}>
        <GitHubProfile />
      </Suspense>
    </div>
  );
}
