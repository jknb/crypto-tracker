import { DEFAULT_CURRENCY } from "../../../shared/constants";

export const useUserSettings = () => {
  // For now, we return a hardcoded value. In the future, this can be extended
  // to fetch user settings from local storage, context, or an API.
  return { currency: DEFAULT_CURRENCY };
};
