import Link from "next/link";

export const Menu = () => {
    return (
        <>
            <ul>
                <li>
                    <Link href="/">Home</Link>
                </li>
                <li>
                    <Link href="/cars">Cars</Link>
                </li>

            </ul>
            <hr/>
        </>
    );
};
