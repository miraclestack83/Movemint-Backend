import styled from 'styled-components';
import Link from 'next/link';
import { Button, TextField, Checkbox, Stepper } from '@material-ui/core';
import CountrySelect from 'react-flags-select';

// breakpoints
export const BREAKPOINTS = {
    XS: 480,
    SM: 576,
    MD: 768,
    LG: 992,
    XL: 1200,
    XXL: 1600,
  };

const StyledWrapper = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: calc(100vh - 0px);
  margin: calc(var(--padding-content) * -1);
  background: var(--color-bg-container);
  transition: background var(--transition-time-when-switch-theme-mode);
  ${breakpoint.md} {
    background: var(--color-bg-layout);
  }
`;

const InputBox = styled.div`
  margin-top: 20px;
`;

const InputLabel = styled.label`
  font-size: 16px;
  margin-bottom: 5px;
  display: block;
`;

const InputWrapper = styled.div`
  // margin-bottom: 20px;
`;

const BtnGrp = styled.div`
  margin-top: 30px;
  .MuiButton-root {
    font-size: 16px;
    padding: 6px 20px;
    height: 42px;
  }
`;

const SignInWrapper = styled.div`
  display: flex;
  align-items: center;
  margin-top: 20px;
  padding: 0 10px;
`;

const MainCard = styled.div`
  max-width: 500px;
  border: none;
  padding: 50px;
  background-color: #fff;
  border-radius: 10px;
  box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);
`;

const InputField = styled(TextField)`
  font-size: 16px;
  border: 1px solid #1e1e1e;
  border-radius: 5px;
  padding: 7px 15px;
`;

const InputFieldPassword = styled(TextField)`
  font-size: 16px;
  border-radius: var(--border-radius-input);
  padding: 7px 15px;
  .MuiInputBase-input {
    border-radius: unset !important;
  }
`;

const NextBtn = styled(Button)`
  margin-top: 10px;
`;

const SignInBtn = styled.span`
  padding: 0 5px 0 0;
`;

const StyleLink = styled(Link)`
  color: #007aff;
  &:hover {
    color: #007aff;
  }
`;

const PrivacyTxt = styled.p`
  font-size: 12px;
  // color: #121212;
  padding: 0 10px;
`;

const PrivacyTxt2 = styled.p`
  font-size: 12px;
  // color: #121212;
  opacity: 0;
  transition: height 0.5s ease, opacity 0.5s ease;
  visibility: hidden;
  padding: 0 10px;
`;

const LearnMoreButton = styled.a`
  cursor: pointer;
  padding-left: 5px;
  color: #007aff;
  &:hover {
    color: #007aff;
  }
`;

const StyledCheckbox = styled(Checkbox)`
  margin-top: 10px;
`;

const CountrySelectWrapper = styled.div`
  button {
    border-radius: 8px !important;
  }
`;

const StepperWrapper = styled(Stepper)`
  max-width: 100%;
  padding: 0px;
  width: 6%;
  padding-left: 1px;
  @media screen and (max-width: 768px) {
    width: calc(100% - 16px);
    padding: 0px;
    .MuiStepLabel-label {
      font-size: 14px;
    }
    .MuiStepper-root {
      width: 30px !important;
    }
    .MuiStep-root {
      width: 30px !important;
    }

    .MuiStepConnector-root {
      width: 30px !important;
    }
    .MuiStepConnector-active {
      width: 30px !important;
    }
    .MuiStepConnector-completed {
      width: 30px !important;
    }
  }
`;

const CountDownTimer = styled.div`
  text-align: center;
  margin-top: 20px;
`;