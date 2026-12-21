package com.codekar.backend;

import org.junit.jupiter.api.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.setup.MockMvcBuilders;
import org.springframework.web.context.WebApplicationContext;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;
import static org.junit.jupiter.api.Assertions.*;
import tools.jackson.databind.json.JsonMapper;

@SpringBootTest
@ActiveProfiles("local")
class PracticeApiTests {
    @Autowired WebApplicationContext context;
    @Autowired @Qualifier("springSecurityFilterChain") jakarta.servlet.Filter security;
    private MockMvc mvc;
    private final JsonMapper json=JsonMapper.builder().build();

    @BeforeEach void setup() {
        mvc = MockMvcBuilders.webAppContextSetup(context).addFilters(security).build();
    }

    String register(String name) throws Exception {
        String user = "{\"username\":\""+name+"\",\"password\":\"fixtureOnly42\"";
        mvc.perform(post("/api/auth/register").contentType("application/json")
                .content(user+",\"email\":\""+name+"@example.invalid\"}")).andExpect(status().isCreated());
        var response=mvc.perform(post("/api/auth/login").contentType("application/json").content(user+"}"))
                .andExpect(status().isOk()).andReturn().getResponse().getContentAsString();
        return "Bearer "+json.readTree(response).get("token").asString();
    }

    @Test void catalogRequiresLogin() throws Exception {
        mvc.perform(get("/api/problems")).andExpect(status().isUnauthorized());
    }

    @Test void usersOnlySeeTheirOwnCode() throws Exception {
        String first=register("firstUser"), second=register("secondUser");
        mvc.perform(get("/api/problems/two-sum").header("Authorization",first)).andExpect(status().isOk());
        mvc.perform(post("/api/problems/two-sum/submissions").header("Authorization",second)
                .contentType("application/json").content("{\"code\":\"sample\",\"language\":\"CPP\"}"))
                .andExpect(status().isCreated());
        mvc.perform(get("/api/users/me/submissions").header("Authorization",first))
                .andExpect(status().isOk()).andExpect(content().string("[]"));
        var body=mvc.perform(get("/api/users/me/submissions").header("Authorization",second))
                .andExpect(status().isOk()).andReturn().getResponse().getContentAsString();
        var item=json.readTree(body).get(0);
        assertEquals("PENDING",item.get("verdict").asString());
        String url="/api/submissions/"+item.get("id").asLong();
        mvc.perform(get(url).header("Authorization",second)).andExpect(status().isOk());
        mvc.perform(get(url).header("Authorization",first)).andExpect(status().isNotFound());
    }
}
