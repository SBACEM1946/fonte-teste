package com.fluig.sbacem.services;

import com.fluig.sbacem.dto.*;
import com.fluig.sbacem.model.UserPrincipal;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Repository;

@Repository
public class UserService {
    Logger logger = LoggerFactory.getLogger(UserService.class);

    public UserPrincipal getProtheusUser(String username) {
        ProtheusService protheusService = new ProtheusService();
        ProtheusLogin login = protheusService.getLogin(username);

        if (login == null || login.getNOME() == null || login.getNOME().equalsIgnoreCase("NULL"))
            return null;
        // return new UserPrincipal("10897030745", "111111", "111111", "Alex Dos Santos
        // Leandro", "OK", "N");
        return new UserPrincipal(username.split("ÞÞÞ")[0], username.split("ÞÞÞ")[1], username.split("ÞÞÞ")[1],
                login.getNOME(), login.getSTATUS(), login.getPRIMEIROACESSO(), login.getMASTER());
    }

    public UserPrincipal getProtheusUserByToken(String token) {
        ProtheusService protheusService = new ProtheusService();
        ProtheusToken login = protheusService.recuperaUsuarioPorToken(token);

        if (login == null || login.getNOME() == null || login.getNOME().equalsIgnoreCase("NULL"))
            return null;
        // return new UserPrincipal("10897030745", "111111", "111111", "Alex Dos Santos
        // Leandro", "OK", "N");
        return new UserPrincipal("", "", "",
                login.getNOME(), login.getSTATUS(), login.getPRIMEIROACESSO(), login.getMASTER());
    }    

}