import styled from "styled-components";

export const PageContainer = styled.div`
  padding: 20px;
`;

export const GalleryContainer = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 16px;
`;

export const Thumbnail = styled.img`
  width: 100%;
  height: 200px;
  overflow: hidden;
  border-radius: 8px;
  object-fit: cover;
  cursor: pointer;
  transition: transform 0.2s;

  &:hover {
    transform: scale(1.05);
  }
`;

export const ModalOverlay = styled.div<{ $isVisible: boolean }>`
  display: ${({ $isVisible }) => ($isVisible ? "flex" : "none")};
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.5);
  justify-content: center;
  align-items: center;
  z-index: 100000;
`;

export const ModalContent = styled.div`
  width: 90%;
  border-radius: 8px;
  text-align: center;
  max-width: 700px;
  animation: fadeIn 0.3s ease-out;

  @media (max-width: ${({ theme }) => theme.breakpoints.sm}) {
    position: relative;
  }

  @keyframes fadeIn {
    from {
      opacity: 0;
      transform: scale(0.95);
    }
    to {
      opacity: 1;
      transform: scale(1);
    }
  }
`;

export const CloseButton = styled.button`
  position: absolute;
  top: 25px;
  right: 25px;
  background: none;
  border: none;
  font-size: 50px;
  cursor: pointer;
  z-index: 99999999;
`;

export const Image = styled.img`
  max-width: 100%;
  border-radius: 8px;
`;

export const NavigationButton = styled.button`
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  background: rgba(0, 0, 0, 0.5);
  color: white;
  border: none;
  border-radius: 50%;
  width: 70px;
  height: 70px;
  font-size: 20px;
  cursor: pointer;

  &:hover {
    background: rgba(0, 0, 0, 0.7);
  }
`;

export const PrevButton = styled(NavigationButton)`
  left: 5px;
  opacity: 0.5;
  transition: all 0.5s ease-in-out;

  @media (max-width: ${({ theme }) => theme.breakpoints.sm}) {
    left: 25px;
  }

`;

export const NextButton = styled(NavigationButton)`
  right: 5px;
  opacity: 0.5;
  transition: all 0.5s ease-in-out;

  @media (max-width: ${({ theme }) => theme.breakpoints.sm}) {
    right: 25px;
  }
`;
export const ContainerButton = styled.div`
  padding: 4rem 2rem;
`

export const ButtonMore = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 8px 6px;
  font-weight: 600;
  font-size: ${({ theme }) => theme.sizes.small};
  line-height: 1.75;
  color: ${({ theme }) => theme.colors.textPrimary};
  background-color: ${({ theme }) => theme.colors.primary};
  cursor: pointer;
  max-width: 250px;
  border-radius: 4px;
  margin: 0 auto;
  
  text-transform: uppercase;
  width: 100%;
  transition: background-color 250ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,
    box-shadow 250ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,
    border-color 250ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,
    color 250ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;
  &:hover {
    color: ${({ theme }) => theme.colors.primary};
    background-color: ${({ theme }) => theme.colors.textSecondary};
  }
`;
