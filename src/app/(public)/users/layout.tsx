import React from "react";
import type {Metadata} from "next";

export const metadata: Metadata = {
    title: "CarsLayout metadata",

};
type Props =  {children: React.ReactNode;}
const CarsLayout= ({children}:Props) => {
    return (
        <>
            {children}
        </>
    );

};
export default CarsLayout;
