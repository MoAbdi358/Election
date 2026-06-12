export interface ElectionCandidate {
  id: string
  name: string
  party: string
  partyClass: string
  voteRingClass: string
  dashboardRingClass: string
  avatar: string
  alt: string
  votes: number
}

export const electionCandidates: ElectionCandidate[] = [
  {
    id: 'cali',
    name: 'Cali Maxamed',
    party: 'Xisbiga Nabadda',
    partyClass: 'text-primary',
    voteRingClass: 'bg-gradient-to-tr from-primary to-surface-tint',
    dashboardRingClass: 'border-tertiary-container',
    avatar:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCmoOVR7hsni6Dh3ZU8pA_abjoyyehB0suH-aJjWg3d7VekcL_RSYVxXm2tusPubNhYRKaqpSSABUeKSirp0DlktcuRKXY2qZEqtGx8p_47px9fQSpfhN5yMgm98nUDclK7gaH74Y5_zMCBCO-6a9hcmb24j9P_u3Inu6g9csHy34w3TqOP0eHOflPwv7YlN7Hd7CB_lWbTnOqiBhMHQYBUGyJLFpPFDpnecV3p6d3o3oJnQCwH6kstt6QwhaPSXnVL2vDIxrPu',
    alt: 'Portrait of Cali Maxamed, leading Somali political candidate',
    votes: 652930,
  },
  {
    id: 'faadumo',
    name: 'Faadumo Geedi',
    party: 'Xisbiga Horumarinta',
    partyClass: 'text-secondary',
    voteRingClass: 'bg-gradient-to-tr from-secondary to-tertiary',
    dashboardRingClass: 'border-primary-container',
    avatar:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDopaMuU1JiZ0FLPEFDNHTfbrWBSI8CRyFiYNL18ncFtwQjgIW6knwhxx217Gei8vAGYqkWHEC0TZxMPMrtGMnfbziHNgfNUe2gguB-QEegW7_vijJHyqOJLXs9IFoRxKhE6ei8yWzrmuJDXPEaqf3nu6lA33yCa7rXeCZQzHzJnK_sBHpDHU7K8hSuZaWtT17OL9GuibESJoF2maJ9ba8muihY9dNJpbkXnGK4pIcL-p61ZAN6_UGCsmsWZDCx6DBFGPdikfJs',
    alt: 'Portrait of Faadumo Geedi, challenger Somali political candidate',
    votes: 593070,
  },
  {
    id: 'hassan',
    name: 'Hassan Farah',
    party: 'Independent',
    partyClass: 'text-outline',
    voteRingClass: 'bg-gradient-to-tr from-surface-variant to-outline',
    dashboardRingClass: 'border-outline',
    avatar:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuB8foDPjqUTVpsXoxDmph6AUBYtiyUSKsE8F2dTj_LvgCfjSwm_8ZMgXC1zHiiVVvETKjLEVvIgkqcnqYt7O8sOztM1TcxH_4Y_X4WzPFqxBBZjV2TBvpkDpOAQZuquoN1iNAg9l2O0h8F4WHEyD7Zi4ggjeQSzs2XSOyJjPKL-e8MvBg9iSKOLstIkSbCAvZgU7oeEC11jMnES4LzqpVP7oFL4raflkj2ZctfeDJFUIbhGTYKbQhIr1JGYR2BdTCQz5ggkOE2C',
    alt: 'Portrait of Hassan Farah, independent Somali political candidate',
    votes: 187400,
  },
]
