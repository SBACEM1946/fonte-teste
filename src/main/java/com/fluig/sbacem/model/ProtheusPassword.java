package com.fluig.sbacem.model;

public class ProtheusPassword {
    private String oldPassword, newPassword, newPasswordRepit;
    public String getOldPassword() {
        return oldPassword;
    }
    public void setOldPassword(String oldPassword) {
        this.oldPassword = oldPassword;
    }
    public String getNewPassword() {
        return newPassword;
    }
    public void setNewPassword(String newPassword) {
        this.newPassword = newPassword;
    }
    public String getNewPasswordRepit() {
        return newPasswordRepit;
    }
    public void setNewPasswordRepit(String newPasswordRepit) {
        this.newPasswordRepit = newPasswordRepit;
    }
    @Override
    public String toString() {
        return "ProtheusPassword{" +
                "oldPassword='" + oldPassword + '\'' +
                ", newPassword='" + newPassword + '\'' +
                ", newPasswordRepit='" + newPasswordRepit + '\'' +
                '}';
    }
}