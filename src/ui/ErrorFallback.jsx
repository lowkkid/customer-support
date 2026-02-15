import Heading from "./Heading.jsx";
import { useNavigate, useRouteError } from "react-router-dom";
import Button from "./Button.jsx";

function ErrorFallback({ children, ...props }) {
  const error = useRouteError();
  const navigate = useNavigate();

  return (
    <main
      className="h-screen bg-grey-50 flex items-center justify-center p-[4.8rem]"
      {...props}
    >
      <div
        className="bg-grey-0 border border-grey-100 rounded-md p-[4.8rem] flex-[0_1_96rem] text-center [&_h1]:mb-[1.6rem] [&_p]:font-['Sono'] [&_p]:mb-[3.2rem] [&_p]:text-grey-500"
        {...props}
      >
        <Heading size="lg">Something went wrong</Heading>
        <p>{error.message}</p>
        <Button size="large" onClick={() => navigate("/")}>
          Try again
        </Button>
      </div>
    </main>
  );
}

export default ErrorFallback;
