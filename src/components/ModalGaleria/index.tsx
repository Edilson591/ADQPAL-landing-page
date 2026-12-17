import { useState } from "react";
import * as S from "./styles";

interface PropsImageGalleryPage {
  imagemData: { url: string; descricao: string }[];
}

function ImageGalleryPage({ imagemData }: PropsImageGalleryPage) {
  const [currentIndex, setCurrentIndex] = useState<number | null>(null);
  const [visibleImages, setVisibleImages] = useState<number>(8);
  const imagesinicial = imagemData.slice(0, visibleImages)

  const handleClose = () => setCurrentIndex(null);

  const handlePrev = () => {
    if (currentIndex !== null) {
      setCurrentIndex((prev) =>
        prev === 0 ? imagesinicial.length - 1 : prev! - 1
      );
    }
  };
  const handleOverlayClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      handleClose();
    }
  };

  const handleNext = () => {
    if (currentIndex !== null) {
      setCurrentIndex((prev) =>
        prev === imagesinicial.length - 1 ? 0 : prev! + 1
      );
    }
  };
  const handleMoreImage = () => {
    setVisibleImages((prev) => Math.min(prev + 10, imagemData.length));
  };

  return (
    <S.PageContainer>
      <S.GalleryContainer>
        {imagesinicial.map((src, index) => (
          <S.Thumbnail
            key={index}
            src={src.url || ""}
            alt={`Thumbnail ${index}`}
            onClick={() => setCurrentIndex(index)}
          />
        ))}
      </S.GalleryContainer>

      {visibleImages < imagemData.length && (
        <S.ContainerButton>
          <S.ButtonMore onClick={handleMoreImage}>Veja mais</S.ButtonMore>
        </S.ContainerButton>
      )}
      <S.ModalOverlay
        $isVisible={currentIndex !== null}
        onClick={handleOverlayClick}
      >
        <S.CloseButton onClick={handleClose}>&times;</S.CloseButton>
        <S.ModalContent>
          {currentIndex !== null && (
            <>
              <S.Image
                src={imagemData[currentIndex].url}
                alt={`Imagem ${currentIndex}`}
              />
              <S.PrevButton onClick={handlePrev}>&lt;</S.PrevButton>
              <S.NextButton onClick={handleNext}>&gt;</S.NextButton>
            </>
          )}
        </S.ModalContent>
      </S.ModalOverlay>
    </S.PageContainer>
  );
}

export default ImageGalleryPage;
