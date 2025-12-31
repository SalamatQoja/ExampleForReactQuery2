import type{ LoginPayload, LoginResponse } from "../types/authSide/auth";
import { useMutation } from "@tanstack/react-query";
import { loginRequest } from "../service/service";
import { useDispatch, useSelector } from "react-redux";
import type{ RootState } from "../store/store";
import { saveTokens } from "../api/api";
import { setUser } from "../store/slice/authslice";

export function useAuthUser() {
  // const { data } = useQuery<GetCurrentProfile | null>({
  //   queryKey: ["employess"],
  //   enabled: false,
  // });

  return useSelector((state: RootState) => state.auth.user);
}

export function useLoginMutation() {
  const dispatch = useDispatch();

  return useMutation<LoginResponse, Error, LoginPayload>({
    mutationFn: loginRequest,
    onSuccess: (data) => {
      saveTokens(data.access, data.refresh);
      dispatch(setUser(data.user));

      console.log("ROLE:", data.user?.role)
    },
  });
}
