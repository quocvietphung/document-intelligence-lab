package dev.creditlab.casework;

import static org.junit.jupiter.api.Assertions.*;
import dev.creditlab.platform.ApprovedResearchSamples;
import java.nio.file.*;
import java.util.TreeSet;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.io.TempDir;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.security.oauth2.server.resource.authentication.JwtAuthenticationToken;
import org.springframework.web.server.ResponseStatusException;

class ResearchReferenceTest {
  @TempDir Path folder;
  private JwtAuthenticationToken identity(){return new JwtAuthenticationToken(Jwt.withTokenValue("test").header("alg","none").claim("sub","test").claim("tenant_id","lab").build());}
  @Test void missingReferencesAreUnavailableWithoutLeakingPaths(){
    var response=new ResearchReferenceController("").read(null,identity());
    assertTrue(response.getBody().toString().contains("available=false"));
    assertFalse(response.getBody().toString().contains("available=true"));
    assertEquals("private, no-store",response.getHeaders().getCacheControl());
  }
  @Test void onlyApprovedNamesCanBeRead(){
    var controller=new ResearchReferenceController(folder.toString());
    assertEquals(404,assertThrows(ResponseStatusException.class,()->controller.read("../secrets/runtime.env",identity())).getStatusCode().value());
  }
  @Test void tamperedPdfIsRejected() throws Exception {
    String name=new TreeSet<>(ApprovedResearchSamples.names()).first();
    Files.writeString(folder.resolve(name),"%PDF-fake");
    assertEquals(503,assertThrows(ResponseStatusException.class,()->new ResearchReferenceController(folder.toString()).read(name,identity())).getStatusCode().value());
  }
  @Test void noUnverifiedIdentityCanRead(){
    assertThrows(AccessDeniedException.class,()->new ResearchReferenceController(folder.toString()).read(null,null));
  }
}
