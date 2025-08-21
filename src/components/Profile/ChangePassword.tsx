import {useState} from "react";
import {useAppDispatch, useAppSelector} from "../../app/hooks.ts";
import {
    useChangePasswordMutation,
    useFetchUserQuery
} from "../../features/api/accountApi.ts";
import {createToken} from "../../utils/constants.ts";
import {setToken} from "../../features/slices/tokenSlice.ts";

interface Props {
    close: () => void;
}

const ChangePassword = ({close}: Props) => {
    const [oldPassword, setOldPassword] = useState('');
    const [newPassword, setNewPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [changePassword, {isSuccess}] = useChangePasswordMutation()
    const dispatch = useAppDispatch();
    const token = useAppSelector(state => state.token);
    const {data} = useFetchUserQuery(token)

    const handleClickClear = () => {
        setOldPassword('');
        setNewPassword('');
        setConfirmPassword('');
    }

    if (isSuccess) {
        dispatch(setToken(createToken(data!.login, newPassword)));
    }

    const handleClickSave = async () => {
        if (!oldPassword || !newPassword || !confirmPassword) {
            alert('Fill all the fields');
            return;
        }
        if (newPassword !== confirmPassword) {
            alert('New password and confirmed password are different');
            return;
        }
        const response = await changePassword([newPassword, createToken(data!.login, oldPassword)]);
        if ('error' in response) { 
            alert('Old password is not correct');
            return;
        }
        dispatch(setToken(createToken(data!.login, newPassword)));
        close();

    };

    return (
        <>
            <label>Old Password:
                <input
                    type="password"
                    onChange={(e) => setOldPassword(e.target.value)}
                    value={oldPassword}
                />
            </label>
            <label>New Password:
                <input
                    type="password"
                    onChange={(e) => setNewPassword(e.target.value)}
                    value={newPassword}
                />
            </label>
            <label>Confirm Password:
                <input
                    type="password"
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    value={confirmPassword}
                />
            </label>
            <button onClick={handleClickSave}>Save and Close</button>
            <button onClick={close}>Close without save</button>
            <button onClick={handleClickClear}>Clear</button>

        </>
    );
};

export default ChangePassword;