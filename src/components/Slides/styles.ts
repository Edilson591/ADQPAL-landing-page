import styled from "styled-components";

interface ProgressProps {
  $progress: number;
}

export const ContainerSlide = styled.div`
  position: relative;
  width: 100%;
  overflow: hidden;
  background: #eef3e8;

  .swiper,
  .swiper-wrapper,
  .swiper-slide,
  .swiper-slide > a,
  .swiper-slide picture {
    width: 100%;
    height: 100svh;
  }

  .swiper-slide > a,
  picture {
    display: block;
  }

  .swiper-button-prev,
  .swiper-button-next {
    width: 2.75rem;
    height: 2.75rem;
    border-radius: 50%;
    color: ${({ theme }) => theme.colors.textSecondary};
    background: rgba(255, 255, 255, 0.9);
    box-shadow: 0 0.25rem 1rem rgba(0, 0, 0, 0.18);
    transition: background 0.2s ease, transform 0.2s ease;
  }

  .swiper-button-prev:hover,
  .swiper-button-next:hover {
    background: #fff;
    transform: scale(1.06);
  }

  .swiper-button-prev::after,
  .swiper-button-next::after {
    font-size: 1rem;
    font-weight: 800;
  }

  .swiper-pagination-bullet {
    width: 0.65rem;
    height: 0.65rem;
    background: #fff;
    opacity: 0.7;
    box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.2);
  }

  .swiper-pagination-bullet-active {
    width: 1.8rem;
    border-radius: 999px;
    opacity: 1;
    background: ${({ theme }) => theme.colors.textSecondary};
  }

  @media (max-width: 767px) {
    .swiper-button-prev,
    .swiper-button-next,
    .swiper-scrollbar {
      display: none;
    }

    .swiper-pagination {
      bottom: 0.75rem;
    }
  }
`;

interface SlideMediaProps {
  $backgroundImage: string;
  $contain?: boolean;
}

export const SlideMedia = styled.div<SlideMediaProps>`
  position: relative;
  width: 100%;
  height: 100%;
  overflow: hidden;

  &::before {
    content: "";
    position: absolute;
    inset: -2rem;
    display: ${({ $contain }) => ($contain ? "block" : "none")};
    background: url("${({ $backgroundImage }) => $backgroundImage}") center / cover;
    filter: blur(24px) brightness(0.72);
    transform: scale(1.08);
  }

  picture {
    position: relative;
    z-index: 1;
  }

  @media (max-width: 767px) {
    picture {
      display: flex;
      align-items: center;
      justify-content: center;
      padding: ${({ $contain }) => ($contain ? "0.75rem 0.5rem 2.75rem" : "0")};
      box-sizing: border-box;
    }

    &::before {
      filter: blur(18px) brightness(0.68);
    }
  }
`;

export const SlideImage = styled.img<{ $contain?: boolean }>`
  display: block;
  width: 100%;
  height: 100%;
  object-fit: ${({ $contain }) => ($contain ? "contain" : "cover")};
  object-position: center;

  @media (max-width: 767px) {
    width: ${({ $contain }) => ($contain ? "auto" : "100%")};
    height: ${({ $contain }) => ($contain ? "auto" : "100%")};
    max-width: 100%;
    max-height: 100%;
  }
`;

export const ProgressBar = styled.div<ProgressProps>`
  position: absolute;
  top: 0;
  left: 0;
  height: 3px;
  z-index: 10;
  width: ${(props) => props.$progress}%;
  background-color: ${(props) => props.theme.colors.textSecondary};
  transition: width 0.1s linear;
`;
