import Principal "mo:core/Principal";
import OutCall "http-outcalls/outcall";

actor {
  public query func transform(input : OutCall.TransformationInput) : async OutCall.TransformationOutput {
    OutCall.transform(input);
  };

  public shared ({ caller }) func getTokenStats(chainId : Text, contractAddress : Text) : async Text {
    let url = "https://api.dexscreener.com/latest/dex/tokens/" # chainId # ":" # contractAddress;
    await OutCall.httpGetRequest(url, [], transform);
  };
};
