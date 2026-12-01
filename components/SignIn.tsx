"use client";

import Link from "next/link";
import styled from "styled-components";

const Card = styled.div`
    margin: 0 auto;
    box-sizing: border-box;
    width: 80%;
    margin-top: 100px;
    background-color: white;
    padding: 24px;
    border: 2px solid #e5e7eb;
`;

const Title = styled.h1`
    font-size: 2.5vw;
    font-weight: bold;
    text-align: center;
`;

const SignInLink = styled(Link)`
    display: block;
    margin-top: 32px;
    padding: 10px 20px;
    background-color: #a855f7;
    color: white;
    font-size: 1.2vw;
    text-align: center;
    text-decoration: none;
`;

export default function SignIn() {
    return (
        <Card>
            <Title>OAuth Project</Title>
            <SignInLink href="/api/auth/signin?callbackUrl=/profile">Sign in with GitHub</SignInLink>
        </Card>
    );
}