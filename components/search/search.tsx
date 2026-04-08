import "./search.css";

interface SearchProps {
    value: string;
    onChange: (value: string) => void;
    placeholder?: string;
}

export default function Search({ value, onChange, placeholder = "Search..." }: SearchProps) {
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        onChange(e.target.value);
    };

    return (
        <div className="search-container">
            <input 
                type="text" 
                className="search-input"
                placeholder={placeholder}
                value={value}
                onChange={handleChange}
            />
        </div>
    );
}