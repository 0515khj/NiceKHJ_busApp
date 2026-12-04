export type Mode = "work" | "home";

export interface BusPick {
  routeName: string;
  getOff: string;
}

export interface StopPick {
  stationId: number;
  stationName: string;
  buses: BusPick[];
}

export const presets: Record<Mode, StopPick[]> = {
  work: [
    {
      stationId: 200000075,
      stationName: "경기도인재개발원.경기연구원",
      buses: [
        { routeName: "9100", getOff: "금토천교" },
        { routeName: "2007", getOff: "의왕청계영업소" },
      ],
    },
    {
      stationId: 200000130,
      stationName: "SK스카이뷰,SK아트리움",
      buses: [{ routeName: "1009", getOff: "금토천교" }],
    },
    {
      stationId: 226000191,
      stationName: "의왕청계영업소",
      buses: [
        { routeName: "1009", getOff: "금토천교" },
        { routeName: "1010", getOff: "금토천교" },
        { routeName: "9100", getOff: "금토천교" },
        { routeName: "3402", getOff: "금토천교" },
        { routeName: "3302", getOff: "금토천교" },
      ],
    },
  ],
  home: [
    {
      stationId: 206000543,
      stationName: "금토천교",
      buses: [
        { routeName: "1009", getOff: "SK스카이뷰,SK아트리움" },
        { routeName: "9100", getOff: "국세청삼거리.아주편한병원" },
        { routeName: "1010", getOff: "의왕톨게이트(갈아타기)" },
      ],
    },
    {
      stationId: 206000542,
      stationName: "삼평교",
      buses: [
        { routeName: "1009", getOff: "SK스카이뷰,SK아트리움" },
        { routeName: "9100", getOff: "국세청삼거리.아주편한병원" },
      ],
    },
    {
      stationId: 226000038,
      stationName: "의왕톨게이트",
      buses: [
        { routeName: "1009", getOff: "SK스카이뷰,SK아트리움" },
        { routeName: "7780", getOff: "SK스카이뷰,SK아트리움" },
        { routeName: "9100", getOff: "국세청삼거리.아주편한병원" },
        { routeName: "7770", getOff: "국세청삼거리.아주편한병원" },
      ],
    },
  ],
};
