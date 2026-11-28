import styled from "@emotion/styled";

const Wrapper = styled.nav`
	display: flex;
	flex-direction: row;
	gap: 6px;
	align-items: center;
	color: ${({ theme }) => theme.main.placeholder};
`;

const Item = styled.div`
	display: flex;
	align-items: center;
	gap: 4px;

	* {
		letter-spacing: 1px !important;
	}
`;

const Link = styled.button`
	border: none;
	background: transparent;
	padding: 0;
	font-family: inherit;
	font-size: 12px;
	font-weight: 600;
	color: ${({ theme }) => theme.main.placeholder};
	cursor: pointer;

	&:hover {
		color: ${({ theme }) => theme.main.primary};
		text-decoration: underline;
	}
`;

export default {
	Wrapper,
	Item,
	Link,
};
