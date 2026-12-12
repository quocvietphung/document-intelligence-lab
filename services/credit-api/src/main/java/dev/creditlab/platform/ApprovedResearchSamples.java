package dev.creditlab.platform;

import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;
import java.security.MessageDigest;
import java.util.HexFormat;
import java.util.Map;
import java.util.Set;

/** Reprocessing is limited to exact hash-pinned private references, never a filename alone. */
public final class ApprovedResearchSamples {
  private ApprovedResearchSamples(){}
  private static final Map<String,String> HASHES=load();
  private static Map<String,String> load(){
    try(var input=ApprovedResearchSamples.class.getResourceAsStream("/kaggle-reference-hashes.json")){
      if(input==null)throw new IllegalStateException("Reference registry unavailable");
      return Map.copyOf(new ObjectMapper().readValue(input,new TypeReference<Map<String,String>>(){}));
    }catch(Exception error){throw new IllegalStateException("Reference registry unavailable");}
  }
  public static boolean matchesDigest(String name,String digest){
    return ApprovedDatevSamples.matchesDigest(name,digest)||(HASHES.containsKey(name)&&HASHES.get(name).equals(digest));
  }
  public static boolean isApproved(String name){return HASHES.containsKey(name);}
  public static Set<String> names(){return HASHES.keySet();}
  public static boolean matches(String name,byte[] bytes){
    try{return matchesDigest(name,HexFormat.of().formatHex(MessageDigest.getInstance("SHA-256").digest(bytes)));}
    catch(Exception error){return false;}
  }
}
