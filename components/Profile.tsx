//this component is used to display the personal information of the user after successfully logging in
"use client";

import {UserProps} from "@/types";
import Image from "next/image";
import styled from "styled-components";

const Card = styled.div`
    margin: 0 auto;
    box-sizing: border-box;
    width: 80%;
    margin-top: 100px;
    background-color: white;
    padding: 40px;
    border: 2px solid #e5e7eb;
`;

const Title = styled.h4`
    margin: 0 auto;
    box-sizing: border-box;
    text-align: center;
    font-size: 2vw;
`;

const StyledDiv = styled.div`
    margin: 0 auto;
    box-sizing: border-box;
    text-align: center;
    margin-top: 24px;
`;

const StyledImage = styled(Image)`
    display: block;
    margin: 0 auto;
    border-radius: 50%;
`;

const Info = styled.div`
    padding: 8px;
`;

const Name = styled.p`
    font-size: 1.5vw;
`;

const Email = styled.p`
    font-size: 1.2vw;
`;

export default function ProfileDisplay({user}: {user:UserProps}) {
    return (
        <Card>
            <Title>Your Information</Title>
            <StyledDiv>
                <StyledImage
                    src={user.picture}
                    alt="profile picture"
                    width={150}
                    height={150}
                />
                <Info>
                    <Name>{user.name}</Name>
                    <Email>{user.email}</Email>
                </Info>
            </StyledDiv>
        </Card>
    );
}