import "./Hero2.css";

interface Hero2Props {
  heading: string;
  text?: string;
}

const Hero2 = ({ heading, text }: Hero2Props) => {
  return (
    <div className="hero-img">
      <div className="heading">
        <h1>{heading}</h1>
        <p>{text || "My Default text"}</p>
      </div>
    </div>
  );
};

export default Hero2;
