import { Link } from "react-router-dom";

interface AuthSwitchLinkProps {
	prompt: string;
	to: string;
	linkText: string;
}

function AuthSwitchLink({ prompt, to, linkText }: AuthSwitchLinkProps) {
	return (
		<p className="mt-7 text-center text-sm text-[#7d8289]">
			{prompt}{" "}
			<Link to={to} className="font-medium text-[#4a67c7]">
				{linkText}
			</Link>
		</p>
	);
}

export default AuthSwitchLink;
