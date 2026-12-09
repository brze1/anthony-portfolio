import GitHubLogo from "../assets/Icon/GitHubLogo";
import LinkedInLogo from "../assets/Icon/LinkedInLogo";
import ResumeIcon from "../assets/Icon/ResumeIcon"
import resumePdf from "../assets/Resume.pdf"
const ContactButton = ({variant,text}) => {
    const variants = {
      github:{
          logo: <GitHubLogo/>,
          link:"https://www.github.com/brze1"
      },
      linkedin: {
          logo: <LinkedInLogo/>,
          link: "https://www.linkedin.com/in/anthony--mitchell/"
      },
      resume: {
        logo: <ResumeIcon/>,
        link: resumePdf
      }
    };
        variant = variants[variant];
  return (
    <a href={variant.link} target="_blank" rel="noopener noreferrer">
    <button className="border rounded p-1 cursor-pointer transition ease-in-out duration-250 hover:bg-stone-300">
      <div className="flex gap-1">
        {variant.logo}
        {text}
      </div>
    </button>
    </a>
  );
};

export default ContactButton;
