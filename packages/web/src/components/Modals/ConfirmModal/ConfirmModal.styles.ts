import styled from "@emotion/styled";

const Container = styled.div`
	width: 100%;
	display: flex;
	flex-direction: column;
	gap: 20px;
	line-height: 1.5;
`;

const Footer = styled.div`
	display: flex;
	justify-content: flex-end;
	gap: 8px;
`;

export default {
	Container,
	Footer,
};