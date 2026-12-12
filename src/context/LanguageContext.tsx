import React, { createContext, useContext, useEffect, useState } from "react";

type Language = "en" | "id";

interface LanguageContextType {
	language: Language;
	setLanguage: (language: Language) => void;
	toggleLanguage: () => void;
}

const LanguageContext = createContext<LanguageContextType | undefined>(
	undefined,
);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({
	children,
}) => {
	const [language, setLanguageState] = useState<Language>(() => {
		if (typeof window === "undefined") return "en";

		const savedLanguage = window.localStorage.getItem(
			"language",
		) as Language | null;
		return savedLanguage === "en" || savedLanguage === "id"
			? savedLanguage
			: "en";
	});

	useEffect(() => {
		window.localStorage.setItem("language", language);
	}, [language]);

	const setLanguage = (nextLanguage: Language) => {
		setLanguageState(nextLanguage);
	};

	const toggleLanguage = () => {
		setLanguageState((currentLanguage) =>
			currentLanguage === "en" ? "id" : "en",
		);
	};

	return (
		<LanguageContext value={{ language, setLanguage, toggleLanguage }}>
			{children}
		</LanguageContext>
	);
};

export const useLanguage = () => {
	const context = useContext(LanguageContext);

	if (!context) {
		throw new Error("use Language must be used within a Language Provider");
	}

	return context;
};
