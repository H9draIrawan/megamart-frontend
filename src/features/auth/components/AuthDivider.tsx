interface AuthDividerProps {
	label?: string;
}

function AuthDivider({ label = "or" }: AuthDividerProps) {
	return (
		<div className="my-5 flex items-center gap-3 text-lg text-[#9aa1ab]">
			<span className="h-px flex-1 bg-[#eceef1]" />
			{label}
			<span className="h-px flex-1 bg-[#eceef1]" />
		</div>
	);
}

export default AuthDivider;
