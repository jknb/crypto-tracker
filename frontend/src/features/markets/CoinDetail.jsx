import { Link, useParams } from "react-router-dom";
import styled from "styled-components";

import { formatPercentage, formatPrice } from "../../../../shared/utils";
import { ErrorMessage } from "../../components/ErrorMessage";
import { LoadingMessage } from "../../components/LoadingMessage";
import { useUserSettings } from "../../hooks/useUserSettings";
import { useCoin } from "./hooks/useCoin";

export function CoinDetail() {
  const { id } = useParams();

  const { currency } = useUserSettings();

  const { data: coin, isLoading, isError, error } = useCoin(id, currency);

  if (isLoading) {
    return (
      <Container>
        <LoadingMessage message="Loading coin details..." />
      </Container>
    );
  }

  if (isError) {
    return (
      <Container>
        <ErrorMessage message={`Error: ${error.message}`} />
      </Container>
    );
  }

  if (!coin) {
    return (
      <Container>
        <ErrorMessage message={"Coin not found"} />
      </Container>
    );
  }

  const md = coin.data.market_data || {};

  const priceChanges = [
    { label: "24 Hours", value: md.price_change_percentage_24h },
    { label: "7 Days", value: md.price_change_percentage_7d },
    { label: "14 Days", value: md.price_change_percentage_14d },
    { label: "1 Month", value: md.price_change_percentage_30d },
    { label: "2 Months", value: md.price_change_percentage_60d },
    { label: "200 Days", value: md.price_change_percentage_200d },
    { label: "1 Year", value: md.price_change_percentage_1y },
  ];

  return (
    <Container>
      <Header>
        <CoinImage src={coin.data.image} alt={coin.name} />
        <CoinInfo>
          <CoinName>
            {coin.data.name}
            <Symbol>{coin.data.symbol}</Symbol>
          </CoinName>
        </CoinInfo>
      </Header>

      <PriceSection>
        <CurrentPrice>{formatPrice(md.current_price, currency)}</CurrentPrice>
        <DayRange>
          <RangeItem>
            <span>24h Low</span>
            <span>{formatPrice(md.low_24h, currency)}</span>
          </RangeItem>
          <RangeItem>
            <span>24h High</span>
            <span>{formatPrice(md.high_24h, currency)}</span>
          </RangeItem>
        </DayRange>
      </PriceSection>

      <PriceChangesSection>
        <SectionTitle>Price Changes</SectionTitle>
        <ChangesGrid>
          {priceChanges.map((change, index) => (
            <ChangeCard key={index}>
              <ChangeLabel>{change.label}</ChangeLabel>
              <ChangeValue $positive={change.value >= 0}>
                {formatPercentage(change.value)}
              </ChangeValue>
            </ChangeCard>
          ))}
        </ChangesGrid>
      </PriceChangesSection>

      {coin.data.description && (
        <Description>
          <h2>About {coin.data.name}</h2>
          <p>{coin.data.description}</p>
        </Description>
      )}
    </Container>
  );
}

const Container = styled.div`
  max-width: 1000px;
  margin: 0 auto;
  padding: 2rem;
`;

const Header = styled.div`
  display: flex;
  align-items: center;
  gap: 1.5rem;
  margin-bottom: 2rem;

  @media (max-width: 768px) {
    flex-direction: column;
    align-items: flex-start;
  }
`;

const CoinImage = styled.img`
  width: 80px;
  height: 80px;
  border-radius: 50%;
`;

const CoinInfo = styled.div`
  flex: 1;
`;

const CoinName = styled.h1`
  font-size: 2.5rem;
  margin-bottom: 0.5rem;
  display: flex;
  align-items: center;
  gap: 1rem;
  color: #e7e9ea;

  @media (max-width: 768px) {
    font-size: 2rem;
  }
`;

const Symbol = styled.span`
  font-size: 1.5rem;
  color: #8b98a5;
  text-transform: uppercase;
  font-weight: 400;
`;

const PriceSection = styled.div`
  background: #16181c;
  border: 1px solid #2f3336;
  border-radius: 12px;
  padding: 2rem;
  margin-bottom: 2rem;
`;

const Description = styled.div`
  background: #16181c;
  border: 1px solid #2f3336;
  border-radius: 12px;
  padding: 2rem;
  margin-bottom: 2rem;

  h2 {
    font-size: 1.5rem;
    margin-bottom: 1rem;
    color: #e7e9ea;
  }

  p {
    color: #8b98a5;
    line-height: 1.8;
    font-size: 1rem;
  }

  a {
    color: #1d9bf0;
    text-decoration: underline;

    &:hover {
      color: #1a8cd8;
    }
  }
`;

const CurrentPrice = styled.div`
  font-size: 3rem;
  font-weight: 700;
  color: #e7e9ea;
  margin-bottom: 1rem;

  @media (max-width: 768px) {
    font-size: 2rem;
  }
`;

const DayRange = styled.div`
  display: flex;
  gap: 2rem;
  margin-top: 1rem;
  font-size: 0.95rem;

  @media (max-width: 768px) {
    gap: 1rem;
  }
`;

const RangeItem = styled.div`
  display: flex;
  flex-direction: column;

  span:first-child {
    color: #8b98a5;
    font-size: 0.85rem;
    margin-bottom: 0.25rem;
  }

  span:last-child {
    color: #e7e9ea;
    font-weight: 600;
  }
`;

const PriceChangesSection = styled.div`
  margin-bottom: 2rem;
`;

const SectionTitle = styled.h2`
  font-size: 1.5rem;
  font-weight: 600;
  margin-bottom: 1rem;
  color: #e7e9ea;
`;

const ChangesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1rem;
`;

const ChangeCard = styled.div`
  background: #16181c;
  border: 1px solid #2f3336;
  padding: 1.25rem;
  border-radius: 12px;
`;

const ChangeLabel = styled.div`
  color: #8b98a5;
  font-size: 0.9rem;
  margin-bottom: 0.5rem;
  font-weight: 500;
`;

const ChangeValue = styled.div`
  font-size: 1.5rem;
  font-weight: 600;
  color: ${(props) => (props.$positive ? "#00d084" : "#f6465d")};
`;
