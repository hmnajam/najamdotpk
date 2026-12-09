export type AllianceItem = {
  id: string;
  name: string;
  logoSrc: string;
  logoClassName: string;
};

// Exact 3x3 grid order matching the reference screenshot
export const ALLIANCES: AllianceItem[] = [
  {
    id: "microsoft",
    name: "Microsoft",
    logoSrc: "/alliances/1.png",
    logoClassName: "h-[88px] w-auto sm:h-[96px]",
  },
  {
    id: "temenos",
    name: "Temenos",
    logoSrc: "/alliances/3.png",
    logoClassName: "h-[88px] w-auto sm:h-[96px]",
  },
  {
    id: "sap",
    name: "SAP",
    logoSrc: "/alliances/2.png",
    logoClassName: "h-[78px] w-auto sm:h-[86px]",
  },
  {
    id: "ibm",
    name: "IBM",
    logoSrc: "/alliances/5.png",
    logoClassName: "h-[82px] w-auto sm:h-[90px]",
  },
  {
    id: "salesforce",
    name: "Salesforce",
    logoSrc: "/alliances/4.png",
    logoClassName: "h-[80px] w-auto sm:h-[88px]",
  },
  {
    id: "oracle",
    name: "Oracle",
    logoSrc: "/alliances/6.png",
    logoClassName: "h-[88px] w-auto sm:h-[96px]",
  },
  {
    id: "redhat",
    name: "Red Hat",
    logoSrc: "/alliances/redhat.png",
    logoClassName: "h-[54px] w-auto sm:h-[62px]",
  },
  {
    id: "servicenow",
    name: "ServiceNow",
    logoSrc: "/alliances/7.png",
    logoClassName: "h-[88px] w-auto sm:h-[96px]",
  },
  {
    id: "aws",
    name: "AWS",
    logoSrc: "/alliances/8.png",
    logoClassName: "h-[72px] w-auto sm:h-[80px]",
  },
];
