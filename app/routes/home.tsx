import type { Route } from "./+types/home";
import Navbar from "~/components/Navbar";
import {resumes} from "../../constants";
import ResumeCard from "~/components/Resume";
import {usePuterStore} from "~/lib/putter";
import {useLocation, useNavigate} from "react-router";
import {useEffect} from "react";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Resumind" },
    { name: "description", content: "Smart Feedback for your degree" },
  ];
}


export default function Home() {
    const { auth} =usePuterStore();
    const navigate = useNavigate();

    useEffect(()=>{
        if(auth.isAuthenticated) navigate('/auth?next=/')
    },[auth.isAuthenticated])
  return(
    <main className="bg-[url('/images/bg-main.svg')] bg-cover">
        <Navbar />
        <section className="main-section">

            <div className="page-heading py-16">
                <h1> Track Application & Resume Ratings</h1>
                <h2> Review your Ssubmissions and check AI-powered feedback</h2>
            </div>

        {resumes.length > 0 &&(
                <div>
        {resumes.map((resume, index)=>
            <div>
                <ResumeCard resume={resume} key={resume.id} />
                {/*<h1 key={index}>{resume.jobTitle} {resume.id}</h1>*/}
            </div>
        )}</div>
        )}
        </section>
  </main>
  );
}
