package com.fluig.sbacem.config.security;

import org.slf4j.*;
import org.springframework.beans.factory.annotation.*;
import org.springframework.security.authentication.*;
import org.springframework.security.core.*;
import org.springframework.security.core.userdetails.*;
import org.springframework.stereotype.*;

import java.util.*;

@Component
public class CustomAuthenticationProvider implements AuthenticationProvider {

    public CustomAuthenticationProvider() {
        super();
    }
    private final Logger log = LoggerFactory.getLogger(CustomAuthenticationProvider.class);

    @Autowired
    UserDetailsServiceImpl userDetailsService;

    @Override
    public Authentication authenticate(final Authentication authentication) throws AuthenticationException {
        
        String name = "";
        String password = "";
        String login = "";

        log.info("[PORTAL ASSOCIADO] authenticate..."+authentication.getName());

        if(userDetailsService.isFixedToken(authentication.getName())){

            name = authentication.getName();
            login = name;
        }else{

            name = authentication.getName();
            password = authentication.getCredentials().toString();
            login = name + "ÞÞÞ" + password;
        }

        final UserDetails principal = userDetailsService.loadUserByUsername(login);
        if (principal != null && principal.isEnabled()) {
            UsernamePasswordAuthenticationToken auth = new UsernamePasswordAuthenticationToken(principal.getUsername(), principal.getPassword(), principal.getAuthorities());
            auth.setDetails(principal);
            return auth;
        }
        return null;
    } 

    @Override
    public boolean supports(final Class<?> authentication) {
        return authentication.equals(UsernamePasswordAuthenticationToken.class);
    }
}