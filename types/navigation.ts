export type RootStackParamList = {
  Dashboard: undefined;
  Scan: undefined;
  Quiz_APP: undefined;
  Quiz_TataSurya: undefined;
  Quiz_Gerhana: undefined;
};

declare global {
  namespace ReactNavigation {
    interface RootParamList extends RootStackParamList {}
  }
} 