import React from 'react';
import {render , screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import Hero from "../landing_page/home/Hero";


describe("Mirza" , ()=>{

    test("renders hero image " , ()=>{
        render(<Hero/>);
        const heroImage=screen.getByAltText("Hero img");
        expect (heroImage).toBeInTheDocument();
        expect(heroImage).toHaveAttribute("src" ,"media/images/homeHero.png");
    });

    test ("renders signup button" , ()=>{
        render(<Hero/>)
        // const signupButton = screen.getByText(/sign up for free/i);
        const signupButton = screen.getByText("Sign up for free");
        expect(signupButton).toBeInTheDocument();
        expect(signupButton).toHaveClass("btn-primary");
    });

});

