package com.fluig.sbacem.model;

import com.fluig.sbacem.services.*;
import org.slf4j.*;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.authority.*;
import org.springframework.security.core.userdetails.*;

import java.io.Serializable;
import java.util.*;

public class UserPrincipal implements UserDetails, Serializable {
    private final Logger log = LoggerFactory.getLogger(UserPrincipal.class);
    private String username;
    private String password;
    private String pw;
    private String name;
    private boolean enabledUser;
    private boolean firstAccess;
    private boolean isHolder;
    private boolean isMaster;

    private Collection<SimpleGrantedAuthority> grantedAuthority;

    public UserPrincipal() {
    }

    public UserPrincipal(String user, String password, String pw, String name, String isEnabled, String firstAccess,
            String isMaster) {

        this.username = user;
        this.password = password;
        this.pw = pw;
        this.name = capitalize(name);
        this.enabledUser = isEnabled.equals("OK");
        this.firstAccess = firstAccess.equals("S");
        grantedAuthority = new ArrayList<>();
        this.isHolder = true;
        this.isMaster = isMaster.equals("S");

        log.info("UserPrincipal: " + this.username + " - " + this.name + " - " + this.enabledUser + " - "
                + this.firstAccess + " - MASTER? " + this.isMaster);
        System.out.println("UserPrincipal: " + this.username + " - " + this.name + " - " + this.enabledUser + " - "
                + this.firstAccess + " - MASTER? " + this.isMaster);
        if (isHolder) {
            grantedAuthority.add(new SimpleGrantedAuthority("ROLE_USER"));
        } else {
            grantedAuthority.add(new SimpleGrantedAuthority("ROLE_USER_NOT_HOLDER"));
        }
        if (this.isMaster) {
            grantedAuthority.add(new SimpleGrantedAuthority("ROLE_MASTER"));
        }
    }

    @Override
    public String getPassword() {
        return this.password;
    }

    @Override
    public String getUsername() {
        return this.username;
    }

    @Override
    public Collection<? extends GrantedAuthority> getAuthorities() {
        return this.grantedAuthority;
    }

    @Override
    public boolean isAccountNonExpired() {
        return false;
    }

    @Override
    public boolean isAccountNonLocked() {
        return false;
    }

    @Override
    public boolean isCredentialsNonExpired() {
        return false;
    }

    @Override
    public boolean isEnabled() {
        return this.enabledUser;
    }

    public void setFirstAccess(boolean firstAccess) {
        this.firstAccess = firstAccess;
    }

    public boolean isFirstAccess() {
        return this.firstAccess;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getPw() {
        return pw;
    }

    public void setPw(String pw) {
        this.pw = pw;
    }

    private String capitalize(String givenString) {
        String[] arr = givenString.split(" ");
        StringBuffer sb = new StringBuffer();

        for (int i = 0; i < arr.length; i++) {
            if (arr[i].length() <= 2)
                sb.append(arr[i].toLowerCase()).append(" ");
            else
                sb.append(Character.toUpperCase(arr[i].charAt(0))).append(arr[i].substring(1).toLowerCase())
                        .append(" ");
        }
        return sb.toString().trim();
    }
}